// src/server/calcSession.js — SERVEUR SEULEMENT (routes pages/api).
// Session des commerciaux : le mot de passe de la calculette (variable Vercel CALC_PASSWORD,
// jamais dans le code : le dépôt est public) donne un cookie signé, valable 30 jours.
// Changer le mot de passe dans Vercel invalide toutes les sessions ouvertes.

import crypto from 'node:crypto';

const COOKIE = 'pbp_calc';
const DUREE_S = 30 * 24 * 3600;

const motDePasse = () => process.env.CALC_PASSWORD || '';
const empreinte = (s) => crypto.createHash('sha256').update(String(s)).digest();
const signature = (texte) => crypto.createHmac('sha256', empreinte(`pbp-calc:${motDePasse()}`)).update(texte).digest('base64url');

export const calcConfigured = () => motDePasse().length > 0;

export function passwordOk(saisi) {
    if (!calcConfigured()) return false;
    return crypto.timingSafeEqual(empreinte(saisi ?? ''), empreinte(motDePasse()));
}

// Secure seulement en https (Vercel) : en local sur http, le navigateur refuserait le cookie.
const secure = (req) => (req.headers['x-forwarded-proto'] === 'https' || process.env.VERCEL ? '; Secure' : '');

export function openSession(req, res) {
    const expire = Math.floor(Date.now() / 1000) + DUREE_S;
    const valeur = `${expire}.${signature(String(expire))}`;
    res.setHeader('Set-Cookie', `${COOKIE}=${valeur}; Path=/; Max-Age=${DUREE_S}; HttpOnly; SameSite=Lax${secure(req)}`);
}

export function closeSession(req, res) {
    res.setHeader('Set-Cookie', `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax${secure(req)}`);
}

/**
 * Clients admis sur /partenaires sans session commerciale : les partenaires à tarif négocié
 * (COMPANY_SPECIFIC_PRICING), plus ceux de la variable Vercel PARTNER_IDS (numéros séparés par des virgules).
 */
export function isPartnerId(id, negocies) {
    const extra = (process.env.PARTNER_IDS || '').split(',').map(s => s.trim()).filter(Boolean);
    return !!negocies[String(id)] || extra.includes(String(id));
}

/** La requête vient-elle d'un commercial connecté ? */
export function isSales(req) {
    if (!calcConfigured()) return false;
    const brut = (req.headers.cookie || '').split(';').map(c => c.trim()).find(c => c.startsWith(`${COOKIE}=`));
    if (!brut) return false;
    const [expire, sig] = brut.slice(COOKIE.length + 1).split('.');
    if (!expire || !sig || !/^\d+$/.test(expire) || Number(expire) < Date.now() / 1000) return false;
    const attendue = signature(expire);
    return sig.length === attendue.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(attendue));
}
