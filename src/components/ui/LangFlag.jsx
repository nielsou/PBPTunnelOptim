// src/components/ui/LangFlag.jsx
import React, { useId } from 'react';

/**
 * Drapeaux du selecteur de langue, en SVG.
 * Les emojis 🇫🇷 🇬🇧 🇵🇱 ne sont pas des caracteres mais des paires de lettres
 * "indicateurs regionaux" : Windows n'embarque aucun glyphe de drapeau, donc
 * Chrome y affiche "FR", "GB", "PL" en toutes lettres. Ces SVG rendent pareil
 * partout, sans dependance ni requete reseau.
 */

const FlagFR = () => (
    <>
        <rect width="3" height="2" fill="#FFFFFF" />
        <rect width="1" height="2" fill="#002654" />
        <rect x="2" width="1" height="2" fill="#CE1126" />
    </>
);

const FlagPL = () => (
    <>
        <rect width="3" height="2" fill="#FFFFFF" />
        <rect y="1" width="3" height="1" fill="#DC143C" />
    </>
);

const FlagGB = ({ clipId }) => (
    <>
        <clipPath id={clipId}>
            {/* Les deux quarts ou la diagonale rouge est decalee sous la blanche */}
            <path d="M1.5,1 h1.5 v1 z v1 h-1.5 z h-1.5 v-1 z v-1 h1.5 z" />
        </clipPath>
        <rect width="3" height="2" fill="#012169" />
        <path d="M0,0 L3,2 M3,0 L0,2" stroke="#FFFFFF" strokeWidth="0.4" />
        <path d="M0,0 L3,2 M3,0 L0,2" stroke="#C8102E" strokeWidth="0.267" clipPath={`url(#${clipId})`} />
        <path d="M1.5,0 v2 M0,1 h3" stroke="#FFFFFF" strokeWidth="0.667" />
        <path d="M1.5,0 v2 M0,1 h3" stroke="#C8102E" strokeWidth="0.4" />
    </>
);

const FLAGS = { fr: FlagFR, en: FlagGB, pl: FlagPL };

const LABELS = { fr: 'France', en: 'United Kingdom', pl: 'Polska' };

export const LangFlag = ({ code, className = 'h-4 w-6' }) => {
    const clipId = useId();
    const Flag = FLAGS[code];
    if (!Flag) return null;

    return (
        <svg
            viewBox="0 0 3 2" role="img" aria-label={LABELS[code] || code}
            preserveAspectRatio="xMidYMid slice"
            className={`shrink-0 rounded-[2px] ring-1 ring-black/10 ${className}`}
        >
            <Flag clipId={clipId} />
        </svg>
    );
};
