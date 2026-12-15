// pages/api/calc-session.js
// GET    : la session commerciale est-elle ouverte ? { ok, configured }
// POST   : { password } → ouvre la session (cookie signé, 30 jours)
// DELETE : ferme la session
import { calcConfigured, passwordOk, openSession, closeSession, isSales } from '../../src/server/calcSession';

export const config = { api: { bodyParser: { sizeLimit: '1kb' } } };

export default async function handler(req, res) {
    res.setHeader('Cache-Control', 'no-store');

    if (req.method === 'GET') return res.status(200).json({ ok: isSales(req), configured: calcConfigured() });

    if (req.method === 'DELETE') {
        closeSession(req, res);
        return res.status(200).json({ ok: false });
    }

    if (req.method !== 'POST') return res.status(405).json({ error: 'Méthode non autorisée' });
    if (!calcConfigured()) return res.status(503).json({ error: 'Mot de passe non configuré (CALC_PASSWORD dans Vercel)' });

    if (!passwordOk(req.body?.password)) {
        // Ralentit les essais à la chaîne
        await new Promise(r => setTimeout(r, 800));
        return res.status(401).json({ error: 'Mot de passe incorrect' });
    }
    openSession(req, res);
    return res.status(200).json({ ok: true });
}
