// pages/api/get-addresses.js — mêmes règles d'accès que get-company
import { isSales, isPartnerId } from '../../src/server/calcSession';
import { COMPANY_SPECIFIC_PRICING } from '../../src/constants';

export default async function handler(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    if (req.method !== 'GET') {
        return res.status(405).json({ message: 'Method Not Allowed' });
    }

    const companyId = String(req.query.companyId || '');

    if (!/^\d{1,12}$/.test(companyId)) {
        return res.status(400).json({ error: "L'ID de la société (companyId) est requis." });
    }
    if (!isSales(req) && !isPartnerId(companyId, COMPANY_SPECIFIC_PRICING)) {
        return res.status(404).json({ error: "Impossible de récupérer les adresses." });
    }

    const AXONAUT_API_KEY = process.env.AXONAUT_API_KEY;
    const AXONAUT_URL = `https://axonaut.com/api/v2/companies/${companyId}/addresses`;

    try {
        const response = await fetch(AXONAUT_URL, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'userApiKey': AXONAUT_API_KEY
            }
        });

        const data = await response.json();

        if (!response.ok) {
            console.error('Erreur Axonaut API (Addresses):', data);
            return res.status(response.status).json({ 
                error: data.message || "Impossible de récupérer les adresses." 
            });
        }

        return res.status(200).json(data);

    } catch (error) {
        console.error('Erreur Serveur:', error);
        return res.status(500).json({ error: 'Erreur interne lors de la récupération des adresses.' });
    }
}