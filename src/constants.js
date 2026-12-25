// src/constants.js

// Constantes Axonaut
export const AXONAUT_THEMES_MAPPING = {
    0: 310470,      // 0% d'acompte
    0.15: 242890,    // 15% d'acompte
    1: 310524       // 100% d'acompte
};
// Chorus Pro, Coupa et autres plateformes d'achats : « Photobooth - Chorus / plateforme 30j fin de mois », sans acompte,
// règlement à J+30 fin de mois après dépôt de la facture sur la plateforme (Niels, 25/12/2026).
export const AXONAUT_THEME_CHORUS = 372440;
export const TVA_RATE = 1.20; // 20%

// Soirs du 24 et du 31 décembre : pas de réservation automatique, tous les ans, devis sur mesure (Niels, 20/12/2026).
// Le tunnel ne demande pas l'heure : on refuse un événement qui COMMENCE ce jour-là. Une location de plusieurs jours
// qui commence avant reste possible (la borne est livrée la veille). La calculette des commerciaux n'est pas concernée.
export const DATES_SUR_DEVIS = ['12-24', '12-31'];
export const dateSurDevis = (dateIso) => /^\d{4}-\d{2}-\d{2}$/.test(dateIso || '') && DATES_SUR_DEVIS.includes(dateIso.slice(5)) ? dateIso : null;
export const TVA_RATE_DECIMAL = 20.0; // Pour le payload Axonaut

// Coordonnées de Paris (Île Saint-Louis, base Photobooth Paris)
export const PARIS_LAT = 48.8517;
export const PARIS_LNG = 2.3570;

// Supplément kilométrique (distance à vol d'oiseau depuis PARIS_LAT/LNG)
// Gratuit jusqu'à DELIVERY_FREE_RADIUS_KM, puis (distance - rayon) × allers-retours × coût/km
export const DELIVERY_FREE_RADIUS_KM = 15;
export const DELIVERY_TRIPS = 4;          // dépose + reprise = 4 trajets
export const DELIVERY_COST_PER_KM_HT = 0.45;


// ======================================================================
// PRIX & LOGIQUE DÉGRESSIVITÉ
// ======================================================================

// --- Modèles ECO (Prix plancher fixe) ---
// Tarif de la CineBooth Illimité (« PRO ») : la CineBooth 300 s'aligne dessus.
const PRIX_ILLIMITE = {
    priceHT: 354.17,
    floorPriceHT: 57.00,
    delivery: 60,
    animation_hour: 45
};

export const PRICING_STRATEGY = {
    'numerique': {
        name: 'CineBooth Digital',
        priceHT: 239.17,
        floorPriceHT: 10.00,
        delivery: 40,
        animation_hour: 45
    },
    // Tirages comptés : jusqu'à 3 exemplaires par photo sans supplément (ils puisent dans les 150).
    '150': {
        name: 'CineBooth 150',
        priceHT: 290.83,
        floorPriceHT: 39.00,
        delivery: 60,
        animation_hour: 45,
        includedPrintsPerPhoto: 3
    },
    // Réservée aux commerciaux (calculette) : même tarif que l'Illimité,
    // jusqu'à 3 exemplaires par photo sans supplément.
    '300': {
        name: 'CineBooth 300',
        ...PRIX_ILLIMITE,
        salesOnly: true,
        includedPrintsPerPhoto: 3
    },
    'illimite': {
        name: 'CineBooth Illimité',
        ...PRIX_ILLIMITE
    },
    'Signature': {
        name: 'Signature',
        priceHT: 497.50,
        floorPriceHT: 79.00,
        delivery: 110,
        animation_hour: 45
    },
    '360': {
        name: 'Videobooth 360',
        priceHT: 697.5,
        floorPriceHT: 129.75,
        delivery: 0,
        animation_hour: 70,
        speaker: 50
    },
};


export const SEASONAL_SURCHARGE = {
    '2026-09': 0/100, // 15% de surcharge pour septembre 2026
};

export const OPTION_FONDIA_HT = 80;
export const OPTION_RGPD_HT = 80;

// Options Impressions
export const OPTION_IMPRESSION_BASE_HT = 100;
export const OPTION_IMPRESSION_PLANCHER_HT = 60;

// Option Template (coût Pro)
export const TEMPLATE_TOOL_PRO_PRICE_HT = 25;

// Tarifs négociés
export const COMPANY_SPECIFIC_PRICING = {
    "29821892": { // FUGA FAMILY
        'illimite': {
            priceHT: 412.50,
            floorPriceHT: 412.50
        },
        template: 0
    },
    "36829130": { // MAMA SHELTER PARIS EAST
        'illimite': {
            priceHT: 412.50,
            floorPriceHT: 412.50
        },
        template: 0
    },
    "30984022": { // MAMA PARIS WEST
        'illimite': {
            priceHT: 412.50,
            floorPriceHT: 412.50
        },
        template: 0
    },
    "28339720": { // MAMA PARIS LA DEFENSE
        'illimite': {
            priceHT: 412.50,
            floorPriceHT: 412.50
        },
        template: 0
    },
    "24606699": { // LE MARCOUNET
        'illimite': {
            priceHT: 412.50,
            floorPriceHT: 412.50
        },
        template: 0
    },
    "29441860": {  // LE NIDA
        'illimite': {
            priceHT: 412.50,
            floorPriceHT: 412.50
        },
        template: 0
    },
    "24977719": { // FOOD SOCIETY
        'illimite': {
            priceHT: 412.50,
            floorPriceHT: 412.50
        },
        template: 0
    }
};

// ======================================================================
// VALEURS FIXES AXONAUT & DIVERS
// ======================================================================

// Valeurs Fixes pour Axonaut
export const AXONAUT_API_BASE_URL = 'https://axonaut.com/api/v2';
// Cible l'API Route interne (elle est relative au domaine actuel)
export const THIRD_PARTY_PROXY_URL = '/api/create-thirdparty';

// Valeurs Fixes pour Axonaut
export const AXONAUT_FIXED_DEFAULTS = {
    commercial: 'contact@photobooth-paris.fr',
    acomptePct: 0.15, // 15%
    nombreMachine: 1,
};

// À 10 jours ou moins de l'événement, la totalité se règle à la commande : le solde est dû à J-10.
export const JOURS_PAIEMENT_TOTAL = 10;

// Conditions générales de vente (une seule page, en français, pour particuliers et professionnels)
export const CGV_URL = 'https://www.photobooth-paris.fr/conditions-generales-de-vente/';

// Commerciaux (mode calculette : /calculette/<slug>)
// L'API Axonaut attend l'email du user dans `business_manager` ; l'id est indicatif.
export const SALES_REPS = {
    heloise: { name: 'Héloïse', email: 'contact@photobooth-paris.fr', axonautUserId: 563192 },
    cedric: { name: 'Cédric', email: 'cedric@photobooth-paris.fr', axonautUserId: 588692 },
};

// URL Zapier (Webhook pour le suivi)
// export const ZAPIER_WEBHOOK_URL = 'https://hooks.zapier.com/hooks/catch/22419571/ufzj95x/';

export const N8N_PROXY_URL = '/api/webhook-n8n';

// Couleurs UI
export const customColor = '#BE2A55';

// ======================================================================
// CONFIGURATION ZAPIER (FLAGS)
// ======================================================================
// Mettez à 'true' pour activer l'envoi à cette étape, 'false' pour désactiver.
export const ENABLE_WEBHOOK_STEP_1 = true; // Evenement
export const ENABLE_WEBHOOK_STEP_2 = true; // Choix de la borne
export const ENABLE_WEBHOOK_STEP_3 = true; // Info perso
export const ENABLE_WEBHOOK_STEP_4 = true; // Devis