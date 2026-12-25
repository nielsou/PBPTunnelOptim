// src/devisAuto.js
// Devis sans navigateur : transforme une demande JSON en devis Axonaut, avec les MÊMES fonctions que la
// calculette (computePrice pour le prix, generateAxonautQuotationBody pour les lignes). Aucun tarif ici.
// Appelé par pages/api/devis.js. Aucun email ne part : seul /events d'Axonaut en envoie, et on n'y touche pas.

import { computePrice } from './pricing';
import { buildSite, haversineKm, DEFAULT_DEPOT_ID } from './zones';
import { AXONAUT_FIXED_DEFAULTS, COMPANY_SPECIFIC_PRICING, JOURS_PAIEMENT_TOTAL, PRICING_STRATEGY, TVA_RATE } from './constants';
import { generateAxonautQuotationBody, generateAxonautThirdPartyBody } from './services/axonautService';
import { getSirenError } from './services/siren';

// Ce que l'agent a le droit de vendre seul. La CineBooth 300 n'est plus proposée.
const BORNES = ['numerique', '150', 'illimite', 'Signature', '360'];
// Seule remise autorisée sans humain : tarif étudiant, sur la borne seule (hors livraison et options).
const REMISES = { etudiant: { pct: 10, libelle: 'Tarif étudiant : -10 % sur la borne' } };
// Remise globale sur tout le devis (champ « remiseGlobale »), en pourcentage, comme celle de la calculette. Elle n'est
// JAMAIS décidée par l'agent : boite ne l'envoie que sur une décision écrite de Niels (Niels, 22/12/2026, cas Mairie
// de Colombes : 15 % pour 4 dates réservées d'un coup). Même plafond que la calculette, pas de cumul avec l'étudiant.
const MAX_REMISE_GLOBALE = 30;
// Remise sur la BORNE seule (champ « remiseBorne »), comme le tarif étudiant mais au pourcentage décidé par Niels,
// une décimale (Niels, 22/12/2026, cas Mairie de Colombes : 11,8 %, la dégressivité de 4 jours d'affilée, offerte
// sur 4 dates séparées). Livraison, animation et options ne bougent pas. Pas de cumul avec une autre remise.
const JOURS_MINI = 3;          // à 3 jours ou moins, c'est un humain qui confirme
const PLAFOND_HT = 2500;       // au-delà, c'est un humain qui chiffre
const JOUR_MS = 24 * 3600 * 1000;

export class DevisRefuse extends Error {
    constructor(statut, message, details) {
        super(message);
        this.statut = statut;
        this.details = details;
    }
}

const arrondi = (n) => Math.round(n * 100) / 100;
const echappe = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function texte(valeur, champ, { max = 120, requis = false } = {}) {
    if (valeur == null || valeur === '') {
        if (requis) throw new DevisRefuse(422, `Il manque : ${champ}`);
        return '';
    }
    if (typeof valeur !== 'string') throw new DevisRefuse(422, `${champ} : texte attendu`);
    const propre = valeur.replace(/\s+/g, ' ').trim();
    if (requis && !propre) throw new DevisRefuse(422, `Il manque : ${champ}`);
    if (propre.length > max) throw new DevisRefuse(422, `${champ} : ${max} caractères au plus`);
    return propre;
}

function entier(valeur, champ, min, max, defaut) {
    if (valeur == null) return defaut;
    if (!Number.isInteger(valeur) || valeur < min || valeur > max) {
        throw new DevisRefuse(422, `${champ} : nombre entier de ${min} à ${max}`);
    }
    return valeur;
}

const jourParis = (date) => date.toLocaleDateString('sv-SE', { timeZone: 'Europe/Paris' });

/** Vérifie la demande et la remet au propre. Tout ce qui sort de l'ordinaire est refusé, jamais deviné. */
export function lireDemande(corps, maintenant = new Date()) {
    if (!corps || typeof corps !== 'object' || Array.isArray(corps)) throw new DevisRefuse(400, 'Demande JSON attendue');
    const { client = {}, evenement = {}, options = {} } = corps;

    const email = texte(client.email, 'email du client', { requis: true }).toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new DevisRefuse(422, 'Email du client invalide');
    if (email.endsWith('@photobooth-paris.fr')) throw new DevisRefuse(422, "L'email est le nôtre, pas celui du client");

    const siren = String(client.siren ?? '').replace(/\D/g, '');
    if (getSirenError(siren)) throw new DevisRefuse(422, 'SIREN invalide (9 chiffres attendus)');

    const date = texte(evenement.date, "date de l'événement", { requis: true });
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10) !== date) {
        throw new DevisRefuse(422, 'Date attendue au format AAAA-MM-JJ');
    }
    const dansJours = Math.round((Date.parse(date) - Date.parse(jourParis(maintenant))) / JOUR_MS);
    if (dansJours <= JOURS_MINI) throw new DevisRefuse(422, `Événement dans ${dansJours} jour(s) : un humain doit confirmer`);
    if (dansJours > 730) throw new DevisRefuse(422, 'Événement dans plus de deux ans');

    const borne = texte(corps.borne, 'borne', { requis: true });
    if (!BORNES.includes(borne)) throw new DevisRefuse(422, `Borne inconnue ou non proposée. Choix : ${BORNES.join(', ')}`);
    const est360 = borne === '360';
    const aOptionsPro = borne === 'illimite' || borne === 'Signature';

    const exemplaires = entier(options.exemplaires, 'exemplaires par photo', 1, 5, 1);
    // Exemplaires inclus dans la borne (CineBooth 150 : jusqu'à 3, sans supplément)
    const inclus = PRICING_STRATEGY[borne]?.includedPrintsPerPhoto || 1;
    if (exemplaires > 1 && !aOptionsPro && exemplaires > inclus) {
        throw new DevisRefuse(422, inclus > 1
            ? `Impression multiple : ${inclus} exemplaires au plus sur cette borne (Illimitée ou Signature au-delà)`
            : 'Impression multiple : Illimitée ou Signature seulement');
    }
    for (const o of ['fondIA', 'rgpd', 'enceinte']) {
        if (options[o] != null && typeof options[o] !== 'boolean') throw new DevisRefuse(422, `Option ${o} : true ou false`);
    }
    if ((options.fondIA || options.rgpd) && !aOptionsPro) throw new DevisRefuse(422, 'Fond IA et RGPD : Illimitée ou Signature seulement');
    if (options.enceinte && !est360) throw new DevisRefuse(422, 'Enceinte : Videobooth 360 seulement');

    const remise = corps.remise ?? null;
    if (remise !== null && !Object.hasOwn(REMISES, remise)) throw new DevisRefuse(422, 'Remise non autorisée');

    let remiseGlobale = null;
    if (corps.remiseGlobale != null) {
        const rg = corps.remiseGlobale;
        if (typeof rg !== 'object' || Array.isArray(rg)) throw new DevisRefuse(422, 'remiseGlobale : { "pct": nombre, "motif": texte } attendu');
        const enPlus = Object.keys(rg).filter((k) => !['pct', 'motif'].includes(k));
        if (enPlus.length) throw new DevisRefuse(422, `remiseGlobale : champ inconnu ${enPlus.join(', ')}`);
        const pct = entier(rg.pct, 'remiseGlobale.pct', 1, MAX_REMISE_GLOBALE, null);
        if (pct === null) throw new DevisRefuse(422, 'remiseGlobale.pct manquant');
        const motif = texte(rg.motif, 'remiseGlobale.motif', { requis: true, max: 300 });
        if (remise !== null) throw new DevisRefuse(422, 'Pas de cumul : remise étudiante ou remise globale, pas les deux');
        remiseGlobale = { pct, motif };
    }

    let remiseBorne = null;
    if (corps.remiseBorne != null) {
        const rb = corps.remiseBorne;
        if (typeof rb !== 'object' || Array.isArray(rb)) throw new DevisRefuse(422, 'remiseBorne : { "pct": nombre, "motif": texte } attendu');
        const enPlus = Object.keys(rb).filter((k) => !['pct', 'motif'].includes(k));
        if (enPlus.length) throw new DevisRefuse(422, `remiseBorne : champ inconnu ${enPlus.join(', ')}`);
        const pct = Math.round(Number(rb.pct) * 10) / 10;
        if (typeof rb.pct !== 'number' || !Number.isFinite(pct) || pct < 0.1 || pct > MAX_REMISE_GLOBALE) throw new DevisRefuse(422, `remiseBorne.pct : entre 0,1 et ${MAX_REMISE_GLOBALE}`);
        const motif = texte(rb.motif, 'remiseBorne.motif', { requis: true, max: 300 });
        if (remise !== null || remiseGlobale !== null) throw new DevisRefuse(422, 'Pas de cumul : une seule remise par devis');
        remiseBorne = { pct, motif };
    }

    // « 30j » : modèle Axonaut « Photobooth - règlement 30d », sans acompte, le client valide le devis par signature
    // (Chorus Pro, mandat administratif, partenaires à 30 jours ; Niels, 22/12/2026, cas Mairie de Colombes).
    const reglement = corps.reglement ?? null;
    // « chorus » : Chorus Pro, Coupa ou autre plateforme d'achats, modèle « Photobooth - Chorus / plateforme 30j fin de mois »
    // (sans acompte, validé par signature ou bon de commande ; Niels, 25/12/2026).
    if (reglement !== null && reglement !== '30j' && reglement !== 'chorus') throw new DevisRefuse(422, 'Règlement : "30j", "chorus" ou rien');

    const connues = ['creer', 'variante', 'client', 'evenement', 'borne', 'options', 'remise', 'remiseGlobale', 'remiseBorne', 'reglement'];
    const enTrop = Object.keys(corps).filter((k) => !connues.includes(k));
    if (enTrop.length) throw new DevisRefuse(422, `Champ inconnu : ${enTrop.join(', ')}`);

    const facturation = client.facturation || {};
    return {
        societeId: client.societeId == null ? null : entier(client.societeId, 'numéro client', 1, 1e9, null),
        societe: texte(client.societe, 'société'),
        nom: texte(client.nom, 'nom du contact', { requis: true }),
        email,
        telephone: texte(client.telephone, 'téléphone', { max: 30 }),
        siren,
        facturation: {
            rue: texte(facturation.rue, 'rue de facturation'),
            cp: texte(facturation.cp, 'code postal de facturation', { max: 10 }),
            ville: texte(facturation.ville, 'ville de facturation'),
        },
        date,
        dansJours,
        jours: entier(evenement.jours, 'nombre de jours', 1, 10, 1),
        lieu: texte(evenement.lieu, 'nom du lieu'),
        adresse: texte(evenement.adresse, "adresse de l'événement", { requis: true, max: 200 }),
        borne,
        est360,
        exemplaires,
        // 360 : heures TOTALES, les 3 premières sont comprises dans le prix
        animationHeures: entier(options.animationHeures, "heures d'animation", 0, 12, 0),
        fondIA: !!options.fondIA,
        rgpd: !!options.rgpd,
        enceinte: !!options.enceinte,
        remise,
        remiseGlobale,
        remiseBorne,
        reglement,
    };
}

/** Position de l'adresse, par le géocodeur public de l'État (IGN). Refuse une adresse mal reconnue. */
export async function situer(adresse) {
    let point;
    try {
        const r = await fetch(`https://data.geopf.fr/geocodage/search?limit=1&q=${encodeURIComponent(adresse)}`, { signal: AbortSignal.timeout(10000) });
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        point = (await r.json()).features?.[0];
    } catch (e) {
        throw new DevisRefuse(503, `Adresse non vérifiée, service indisponible (${e.message})`);
    }
    if (!point || point.properties.score < 0.6) throw new DevisRefuse(422, "Adresse de l'événement non reconnue");
    const [lng, lat] = point.geometry.coordinates;
    const p = point.properties;
    return { lat, lng, libelle: p.label, rue: p.name, cp: p.postcode, ville: p.city };
}

/** Prix et corps du devis Axonaut. Fonction pure : rien n'est créé. */
export function preparerDevis(d, position, societeId) {
    const site = buildSite(DEFAULT_DEPOT_ID);
    const distanceKm = haversineKm(site.origin, position.lat, position.lng);
    if (distanceKm > site.delivery.maxKm) throw new DevisRefuse(422, `Événement à ${Math.round(distanceKm)} km : hors zone de livraison`);
    // Partenaire à tarif négocié (COMPANY_SPECIFIC_PRICING) : son prix et 0 % d'acompte, comme la page /partenaires du
    // tunnel (modèle « Photobooth - règlement 30d »), à toute date : leur accord est le règlement à J+30 fin de mois
    // (devis D031226-32 de Cédric, fait 7 jours avant l'événement, en 30 jours).
    // Niels, 23/12/2026, cas Mama Shelter.
    const negocie = !!(societeId && COMPANY_SPECIFIC_PRICING[String(societeId)]);
    if (negocie && (d.remise || d.remiseGlobale || d.remiseBorne)) throw new DevisRefuse(422, 'Client à tarif négocié : pas de remise en plus');

    const cadre = !d.est360;
    const formData = {
        isPro: !!d.societe, isPartnerMode: negocie, companyId: societeId,
        model: d.borne, eventDate: d.date, eventDuration: d.jours,
        delivery: true, deliveryLat: position.lat, deliveryLng: position.lng,
        templateTool: cadre, proImpressions: d.exemplaires, proFondIA: d.fondIA, proRGPD: d.rgpd,
        optionSpeaker: d.enceinte, proAnimationHours: d.animationHeures || 'none',
    };
    const prix = computePrice({ formData, site, t: (cle) => cle, isPartnerClient: negocie, quoteId: null });
    const acomptePct = (d.reglement === '30j' || d.reglement === 'chorus' || negocie) ? 0 : d.dansJours <= JOURS_PAIEMENT_TOTAL ? 1 : AXONAUT_FIXED_DEFAULTS.acomptePct;

    const corps = generateAxonautQuotationBody({
        ...prix.axonautData,
        ...AXONAUT_FIXED_DEFAULTS,
        dateEvenement: d.date,
        adresseLivraisonComplete: echappe(d.lieu ? `${d.lieu} - ${position.libelle}` : position.libelle),
        nombreJours: d.jours,
        templateInclus: cadre,
        livraisonIncluse: true,
        acomptePct,
        discountPercent: d.remiseGlobale ? d.remiseGlobale.pct : 0,
        discountComment: d.remiseGlobale ? echappe(d.remiseGlobale.motif) : '',
        chorus: d.reglement === 'chorus',
    }, societeId ?? 0, 'fr');

    let remiseHT = 0;
    const remiseLigne = d.remise ? REMISES[d.remise]
        : d.remiseBorne ? { pct: d.remiseBorne.pct, libelle: echappe(d.remiseBorne.motif) } : null;
    if (remiseLigne) {
        const { pct, libelle } = remiseLigne;
        const base = corps.products.find((p) => p.product_code === 'P-BASE');
        remiseHT = arrondi((base.price * base.quantity - (base.discount_flat || 0)) * pct / 100);
        base.discount_flat = arrondi((base.discount_flat || 0) + remiseHT);
        base.description += `<p><strong>${libelle}</strong></p>`;
    }

    const lignes = corps.products.map((p) => ({ nom: p.name, montantHT: arrondi(p.price * p.quantity - (p.discount_flat || 0)) }));
    const totalHT = arrondi(lignes.reduce((s, l) => s + l.montantHT, 0));

    // Filet : les lignes envoyées doivent retomber sur le prix de la calculette, sinon on n'envoie rien.
    if (!Number.isFinite(totalHT) || Math.abs(totalHT - (prix.totalHT - remiseHT)) > 0.05) {
        throw new DevisRefuse(500, 'Les lignes du devis ne correspondent pas au prix calculé', { totalHT, attendu: arrondi(prix.totalHT - remiseHT) });
    }
    if (totalHT > PLAFOND_HT) throw new DevisRefuse(422, `Devis de ${totalHT} € HT : au-delà de ${PLAFOND_HT} €, un humain chiffre`);

    // Remise globale : appliquée par Axonaut sur le total HT des lignes (global_discount en pourcentage).
    const remiseGlobaleHT = d.remiseGlobale ? arrondi(totalHT * d.remiseGlobale.pct / 100) : 0;
    const netHT = arrondi(totalHT - remiseGlobaleHT);
    const totalTTC = arrondi(netHT * TVA_RATE);
    return {
        corps,
        resume: { lignes, remiseHT, remiseGlobaleHT, remiseGlobalePct: d.remiseGlobale?.pct || 0, totalHT: netHT, totalTTC, acompteTTC: arrondi(totalTTC * acomptePct), acomptePct, distanceKm: Math.round(distanceKm), adresse: position.libelle },
    };
}

// ----------------------------------------------------------------------
// AXONAUT
// ----------------------------------------------------------------------

async function axonaut(cle, methode, route, corps) {
    const r = await fetch(`https://axonaut.com/api/v2/${route}`, {
        method: methode,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json', userApiKey: cle },
        body: corps ? JSON.stringify(corps) : undefined,
        signal: AbortSignal.timeout(25000),
    });
    const brut = await r.text();
    let data;
    try { data = JSON.parse(brut); } catch { data = null; }
    if (!r.ok || data === null) {
        throw new DevisRefuse(502, `Axonaut a répondu ${r.status} sur ${methode} /${route.split('?')[0]}`, { message: data?.message || data?.error?.message || null });
    }
    return data;
}

/** Fiche client existante, ou null. Ne modifie jamais une fiche existante. */
export async function trouverClient(cle, d) {
    if (d.societeId) return (await axonaut(cle, 'GET', `companies/${d.societeId}`)).id;
    const contacts = await axonaut(cle, 'GET', `employees?email=${encodeURIComponent(d.email)}`);
    const ids = [...new Set((Array.isArray(contacts) ? contacts : [])
        .filter((e) => (e.email || '').trim().toLowerCase() === d.email && e.company_id)
        .map((e) => e.company_id))];
    if (ids.length > 1) throw new DevisRefuse(409, 'Plusieurs fiches Axonaut pour cet email : préciser le numéro client', { societes: ids });
    return ids[0] ?? null;
}

/** Refuse un deuxième devis pour la même date (la date est écrite dans la ligne de la borne). */
export async function verifierDoublon(cle, societeId, dateIso) {
    const devis = await axonaut(cle, 'GET', `companies/${societeId}/quotations`);
    const jour = dateIso.split('-').reverse().join('/');
    const memes = (Array.isArray(devis) ? devis : [])
        .filter((q) => !/refus|cancel/i.test(q.status || ''))
        .filter((q) => (q.quotation_lines || []).some((l) => (l.details || '').includes(jour)));
    if (memes.length) {
        throw new DevisRefuse(409, `Un devis existe déjà pour le ${jour}`, { devis: memes.map((q) => ({ numero: q.number, statut: q.status, totalTTC: q.total_amount })) });
    }
}

export async function creerClient(cle, d, position) {
    const f = d.facturation;
    const corps = generateAxonautThirdPartyBody({
        isPro: !!d.societe, companyName: d.societe, fullName: d.nom, email: d.email, phone: d.telephone, siren: d.siren,
        billingStreet: f.rue || position.rue, billingZipCode: f.cp || position.cp, billingCity: f.ville || position.ville,
    }, 'fr');
    const societe = await axonaut(cle, 'POST', 'companies', corps);
    if (!societe.id) throw new DevisRefuse(502, "Axonaut n'a pas rendu de numéro client");
    if (d.societe) {
        const [prenom, ...reste] = d.nom.split(' ');
        try {
            await axonaut(cle, 'POST', 'employees', { company_id: societe.id, firstname: prenom, lastname: reste.join(' ') || prenom, email: d.email, cellphone_number: d.telephone });
        } catch (e) {
            // La fiche existe : on rend son numéro, pour qu'un nouvel essai ne la crée pas deux fois.
            throw new DevisRefuse(502, 'Fiche client créée, mais pas son contact', { societeId: societe.id, cause: e.message });
        }
    }
    return societe.id;
}

export async function creerDevis(cle, corps) {
    const q = await axonaut(cle, 'POST', 'quotations', corps);
    if (!q.id || !q.number) throw new DevisRefuse(502, "Axonaut n'a pas rendu de numéro de devis");
    return { id: q.id, numero: q.number, totalHT: q.pre_tax_amount, totalTTC: q.total_amount, lienSignature: q.customer_portal_url || null, pdf: q.public_path || null };
}
