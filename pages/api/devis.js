// pages/api/devis.js
// POST : prépare un devis (aperçu, par défaut) ou le crée dans Axonaut ({ "creer": true }), sans navigateur.
// { "variante": true } : un autre devis pour la même date que le devis en cours du client (autre borne, plus
// d'exemplaires, autre option), l'ancien restant valable ; sans ce drapeau, un deuxième devis à la même date est refusé.
// Réservé à l'agent de la boîte mail : en-tête « Authorization: Bearer <DEVIS_API_TOKEN> ».
// Sans DEVIS_API_TOKEN dans les variables Vercel, la route est fermée.

import crypto from 'node:crypto';
import { lireDemande, situer, preparerDevis, trouverClient, verifierDoublon, creerClient, creerDevis, DevisRefuse } from '../../src/devisAuto';

export const config = { api: { bodyParser: { sizeLimit: '20kb' } }, maxDuration: 60 };

const empreinte = (s) => crypto.createHash('sha256').update(s).digest();

export default async function handler(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    if (req.method !== 'POST') return res.status(405).json({ ok: false, erreur: 'POST seulement' });

    const jeton = process.env.DEVIS_API_TOKEN || '';
    if (jeton.length < 32) return res.status(503).json({ ok: false, erreur: 'Route fermée : DEVIS_API_TOKEN absent' });
    const recu = (req.headers.authorization || '').replace(/^Bearer /, '');
    if (!crypto.timingSafeEqual(empreinte(recu), empreinte(jeton))) return res.status(401).json({ ok: false, erreur: 'Accès refusé' });

    try {
        const creer = req.body?.creer === true;
        const variante = req.body?.variante === true;
        const demande = lireDemande(req.body);
        const position = await situer(demande.adresse);

        const cle = process.env.AXONAUT_API_KEY;
        if (creer && !cle) throw new DevisRefuse(500, 'Clé Axonaut absente');

        // Les lectures se font aussi en aperçu, pour annoncer un doublon avant la création.
        let societeId = demande.societeId;
        if (cle) {
            societeId = await trouverClient(cle, demande);
            if (societeId && !variante) await verifierDoublon(cle, societeId, demande.date);
        }

        // Calculé avant toute écriture : un devis refusé ne laisse pas de fiche orpheline.
        const { resume } = preparerDevis(demande, position, societeId);
        if (!creer) return res.status(200).json({ ok: true, apercu: true, axonautVerifie: !!cle, societeId, clientACreer: !societeId, ...resume });

        const clientCree = !societeId;
        if (clientCree) societeId = await creerClient(cle, demande, position);
        let devis;
        try {
            devis = await creerDevis(cle, preparerDevis(demande, position, societeId).corps);
        } catch (e) {
            throw new DevisRefuse(e.statut || 502, `Devis non créé : ${e.message}`, { ...e.details, societeId, clientCree });
        }
        const ecart = Math.abs(Number(devis.totalTTC) - resume.totalTTC) > 0.05;
        return res.status(201).json({ ok: true, apercu: false, societeId, clientCree, devis, ...resume, ...(ecart && { alerte: 'Le total Axonaut diffère du total calculé' }) });
    } catch (e) {
        if (e instanceof DevisRefuse) return res.status(e.statut).json({ ok: false, erreur: e.message, details: e.details });
        console.error('devis :', e.name, e.message);
        return res.status(500).json({ ok: false, erreur: 'Erreur interne' });
    }
}
