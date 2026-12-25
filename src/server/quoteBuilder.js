// src/server/quoteBuilder.js — SERVEUR SEULEMENT (pages/api/create-quote).
// Le navigateur n'envoie plus un devis tout fait : il envoie les choix du client, et le prix est
// recalculé ici avec le code de la calculette (computePrice, generateAxonautQuotationBody).
// Ce qu'un client ne peut pas décider seul (remise, acompte, CineBooth 300, commercial) n'est
// accepté qu'avec une session commerciale.

import { computePrice } from '../pricing';
import { resolveZone, DEFAULT_DEPOT_ID } from '../zones';
import { generateAxonautQuotationBody } from '../services/axonautService';
import { AXONAUT_FIXED_DEFAULTS, COMPANY_SPECIFIC_PRICING, JOURS_PAIEMENT_TOTAL, SALES_REPS, dateSurDevis } from '../constants';

export class QuoteRefused extends Error {
    constructor(status, message) { super(message); this.status = status; }
}

const ACOMPTES = [0, AXONAUT_FIXED_DEFAULTS.acomptePct, 1];
const MAX_REMISE = 30; // même plafond que la calculette (Step4Recap)
const MODES = ['public', 'partner', 'calc'];
const arrondi = (n) => Math.round(n * 100) / 100;

const num = (v) => (v === null || v === undefined || v === '' ? null : Number(v));
const bool = (v) => v === true;
const texte = (v, max) => String(v ?? '').slice(0, max);

/** Les seuls champs du formulaire dont le prix dépend, remis au propre. */
function lireFormulaire(f = {}) {
    return {
        eventDate: /^\d{4}-\d{2}-\d{2}$/.test(f.eventDate || '') ? f.eventDate : '',
        eventDuration: Math.min(Math.max(parseInt(f.eventDuration, 10) || 1, 1), 30),
        model: texte(f.model, 30),
        proAnimationHours: /^(none|\d{1,2})$/.test(String(f.proAnimationHours ?? 'none')) ? (f.proAnimationHours ?? 'none') : 'none',
        proFondIA: bool(f.proFondIA),
        proRGPD: bool(f.proRGPD),
        optionSpeaker: bool(f.optionSpeaker),
        delivery: f.delivery !== false,
        proImpressions: Math.min(Math.max(parseInt(f.proImpressions, 10) || 1, 1), 5),
        templateTool: bool(f.templateTool),
        isPro: bool(f.isPro),
        deliveryLat: num(f.deliveryLat),
        deliveryLng: num(f.deliveryLng),
        deliveryCountryCode: texte(f.deliveryCountryCode, 5) || undefined,
        stickerPack: texte(f.stickerPack, 40),
    };
}

/**
 * @param {object} req  corps envoyé par le tunnel : { form, mode, lang, companyId, companyAddressId,
 *                      acomptePct, discountPercent, discountComment, salesRep, adresseLivraison }
 * @param {object} ctx  { isSales: session commerciale ouverte, now: Date }
 * @returns {{ body, totalHT }} le corps du devis Axonaut et le total HT calculé (avant remise globale)
 */
export function buildQuote(req, { isSales, now = new Date() }) {
    if (!req || typeof req !== 'object' || !req.form) throw new QuoteRefused(400, 'Demande incomplète : rechargez la page.');
    const mode = MODES.includes(req.mode) ? req.mode : 'public';
    if (mode === 'calc' && !isSales) throw new QuoteRefused(403, 'Session commerciale expirée : reconnectez-vous à la calculette.');

    const lang = ['fr', 'en', 'pl'].includes(req.lang) ? req.lang : 'fr';
    const companyId = /^\d{1,12}$/.test(String(req.companyId ?? '')) ? String(req.companyId) : null;
    if (!companyId) throw new QuoteRefused(400, 'Client manquant.');

    const f = lireFormulaire(req.form);
    if (!f.eventDate || f.deliveryLat == null || f.deliveryLng == null) throw new QuoteRefused(400, 'Date ou adresse manquante.');
    if (mode !== 'calc' && dateSurDevis(f.eventDate)) throw new QuoteRefused(422, 'Date non disponible via la réservation automatique : contactez-nous pour un devis sur mesure.');

    // Même dépôt que dans le navigateur : pages internes = Paris, sinon d'après l'adresse
    const forced = mode === 'public' ? null : { id: DEFAULT_DEPOT_ID, internal: true };
    const zone = resolveZone({ lat: f.deliveryLat, lng: f.deliveryLng, countryCode: f.deliveryCountryCode, lang, forced });
    const site = zone.site;
    if (zone.status === 'out_of_area') throw new QuoteRefused(422, 'Adresse hors zone.');
    if (site.endAction === 'lead') throw new QuoteRefused(422, 'Pas de devis en ligne pour cette ville.');

    // Calculette = session commerciale vérifiée plus haut
    const calc = mode === 'calc';
    const model = site.models[f.model];
    if (!model) throw new QuoteRefused(422, 'Borne inconnue.');
    if (model.salesOnly && !calc) throw new QuoteRefused(403, 'Borne réservée aux commerciaux.');
    if (zone.status === 'pickup_only') {
        if (['Signature', '360'].includes(f.model)) throw new QuoteRefused(422, 'Borne non disponible en retrait.');
        f.delivery = false;
    }

    const isPartnerMode = mode !== 'public';
    const isPartnerClient = !!COMPANY_SPECIFIC_PRICING[companyId];
    const formData = { ...f, isPartnerMode, companyId };
    const prix = computePrice({ formData, site, t: (k) => k, isPartnerClient, quoteId: null });

    // Acompte : comme dans le tunnel (useQuoteLogic.handleSubmit)
    const diffDays = Math.ceil((new Date(f.eventDate) - now) / (1000 * 60 * 60 * 24));
    let acomptePct;
    // Chorus / Coupa : seulement en calculette, toujours sans acompte (Niels, 25/12/2026).
    const chorus = calc && req.chorus === true;
    if (chorus) acomptePct = 0;
    else if (calc && ACOMPTES.includes(req.acomptePct)) acomptePct = req.acomptePct;
    else if (diffDays <= JOURS_PAIEMENT_TOTAL) acomptePct = 1;
    else if (isPartnerClient && isPartnerMode) acomptePct = 0;
    else acomptePct = AXONAUT_FIXED_DEFAULTS.acomptePct;

    const discountPercent = calc ? Math.min(Math.max(Number(req.discountPercent) || 0, 0), MAX_REMISE) : 0;
    const discountComment = calc ? texte(req.discountComment, 300) : '';
    const rep = calc ? SALES_REPS[req.salesRep] : null;

    const inputs = {
        ...prix.axonautData,
        ...AXONAUT_FIXED_DEFAULTS,
        ...(rep && { commercial: rep.email }),
        dateEvenement: f.eventDate,
        adresseLivraisonComplete: texte(req.adresseLivraison, 300),
        nombreJours: f.eventDuration,
        templateInclus: f.templateTool,
        livraisonIncluse: f.delivery !== false,
        acomptePct,
        discountPercent,
        discountComment,
        chorus,
    };
    if (/^\d{1,12}$/.test(String(req.companyAddressId ?? ''))) inputs.company_address_id = Number(req.companyAddressId);

    const body = generateAxonautQuotationBody(inputs, Number(companyId), lang);

    // Filet : les lignes doivent retomber sur le prix calculé, sinon on n'envoie rien
    const lignes = body.products.reduce((s, p) => s + p.price * p.quantity - (p.discount_flat || 0), 0);
    if (!Number.isFinite(lignes) || Math.abs(lignes - prix.totalHT) > 0.05) {
        throw new QuoteRefused(500, 'Les lignes du devis ne correspondent pas au prix calculé.');
    }
    return { body, totalHT: arrondi(prix.totalHT) };
}
