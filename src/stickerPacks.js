// src/stickerPacks.js
// Packs de stickers ("digital props") que le client choisit dans le tunnel.
// Les noms sont ceux des dossiers de event_generator/stickers : c'est ce nom qui
// part dans le devis et le webhook n8n, et qui s'écrit dans la colonne Stickers
// de Production (main.py le reconnaît tel quel). Les mêmes packs sont sur les
// bornes (photobooth-agent, STICKER_PACKS).
// Vignettes : public/stickers/<pack>/01.webp ... (count fichiers).

export const STICKER_PACKS = [
    { id: '01-janvier', month: 1, count: 19 },
    { id: '02-fevrier', month: 2, count: 20 },
    { id: '03-mars', month: 3, count: 20 },
    { id: '04-avril', month: 4, count: 20 },
    { id: '05-mai', month: 5, count: 20 },
    { id: '06-juin', month: 6, count: 20 },
    { id: '07-juillet', month: 7, count: 20 },
    { id: '08-aout', month: 8, count: 20 },
    { id: '09-septembre', month: 9, count: 20 },
    { id: '10-octobre', month: 10, count: 20 },
    { id: '11-novembre', month: 11, count: 20 },
    { id: '12-decembre', month: 12, count: 20 },
    // Packs à thème, au choix toute l'année (stickers_packs.PACKS_MAISON)
    { id: 'mariage', count: 20 },
    { id: 'anniversaire', count: 19 },
    { id: 'evjf', count: 20 },
    { id: 'babyshower', count: 20 },
    { id: 'diplomes', count: 20 },
    { id: 'gatsby', count: 19 },
    { id: 'disco', count: 19 },
    { id: 'casino', count: 18 },
    { id: 'futuriste', count: 19 },
    { id: 'aviation', count: 19 },
];

/** Les 12 packs de l'année, de janvier à décembre. */
export const MONTH_PACKS = STICKER_PACKS.filter(p => p.month);
/** Les packs à thème, au choix toute l'année. */
export const THEME_PACKS = STICKER_PACKS.filter(p => !p.month);

const BY_ID = Object.fromEntries(STICKER_PACKS.map(p => [p.id, p]));

/** Mois (1-12) d'une date AAAA-MM-JJ, ou du jour si elle manque. */
const monthOf = (isoDate) => Number((isoDate || '').slice(5, 7)) || (new Date().getMonth() + 1);

/** Le pack du mois de l'événement : celui qui part si le client ne choisit rien. */
export const seasonPack = (isoDate) => STICKER_PACKS.find(p => p.month === monthOf(isoDate));

/** Le pack retenu : le choix du client s'il existe, sinon celui du mois. */
export const resolveStickerPack = (choice, isoDate) => BY_ID[choice] || seasonPack(isoDate);

/** Clé de traduction du nom du pack (stickers.theme.<mois> ou stickers.theme.<id>). */
export const stickerThemeKey = (pack) => `stickers.theme.${pack.month || pack.id}`;

/** URL de la vignette n (1..count). */
export const stickerThumb = (pack, n) => `/stickers/${pack.id}/${String(n).padStart(2, '0')}.webp`;

/** Ordre d'affichage : le pack du mois, les packs à thème, puis les autres mois. */
export const orderedPacks = (isoDate) => {
    const season = seasonPack(isoDate);
    return [season, ...STICKER_PACKS.filter(p => !p.month), ...STICKER_PACKS.filter(p => p.month && p !== season)];
};
