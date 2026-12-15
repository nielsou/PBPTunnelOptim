// pages/api/create-quote.js
// Crée le devis Axonaut du tunnel. Le navigateur envoie les choix du client ; le prix et les lignes
// sont recalculés ici (src/server/quoteBuilder.js) : un prix venu du navigateur n'est jamais accepté.

import { buildQuote, QuoteRefused } from '../../src/server/quoteBuilder';
import { isSales } from '../../src/server/calcSession';

const AXONAUT_API_BASE_URL = 'https://axonaut.com/api/v2';

export const config = { api: { bodyParser: { sizeLimit: '20kb' } } };

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Méthode non autorisée. Seul POST est supporté.' });
  }

  let quote;
  try {
    quote = buildQuote(req.body, { isSales: isSales(req) });
  } catch (e) {
    if (e instanceof QuoteRefused) return res.status(e.status).json({ error: e.message });
    console.error('Devis non calculé :', e);
    return res.status(500).json({ error: 'Erreur interne lors du calcul du devis.' });
  }

  const AXONAUT_API_KEY = process.env.AXONAUT_API_KEY;
  if (!AXONAUT_API_KEY) {
    return res.status(500).json({ error: "Erreur de configuration du serveur : Clé API Axonaut manquante." });
  }

  try {
    const axonautResponse = await fetch(`${AXONAUT_API_BASE_URL}/quotations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'userApiKey': AXONAUT_API_KEY },
      body: JSON.stringify(quote.body),
    });
    const data = await axonautResponse.json();

    if (!axonautResponse.ok) {
      console.error("Erreur Axonaut lors de la création du devis:", axonautResponse.status, data);
      return res.status(axonautResponse.status).json({
        error: data.message || "Échec de la création du devis Axonaut.",
        details: data
      });
    }

    console.log(`✅ Devis Axonaut créé. ID: ${data.id}, total HT calculé ${quote.totalHT}`);
    return res.status(201).json(data);

  } catch (error) {
    console.error('Erreur réseau interne ou échec du fetch (Proxy Devis):', error);
    return res.status(500).json({ error: `Erreur interne du proxy : ${error.message}` });
  }
}
