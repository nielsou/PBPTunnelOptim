// src/components/steps/Step2Config.jsx
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Truck, Video, Zap, Gem, Ban, Music, RefreshCcw, Star, Check, Printer, Package, Clock, ChevronRight, X, Smile } from 'lucide-react';
import { formatMoney } from '../../zones';
import { MONTH_PACKS, THEME_PACKS, seasonPack, resolveStickerPack, stickerThemeKey, stickerThumb } from '../../stickerPacks';

// Nom du mois dans la langue de la page ("Mars", "March")
const monthName = (m) => {
    const lang = (typeof document !== 'undefined' && document.documentElement.lang) || 'fr';
    const s = new Intl.DateTimeFormat(lang, { month: 'long' }).format(new Date(2000, m - 1, 1));
    return s.charAt(0).toUpperCase() + s.slice(1);
};

/**
 * Choix du pack de stickers ("digital props") en deux familles : les 12 thèmes
 * de l'année (janvier à décembre) et les packs à thème. Le mois de l'événement
 * est mis en avant et retenu si le client ne touche à rien. Plus le client
 * personnalise sa borne dans le tunnel, plus il s'y projette.
 */
const StickerPicker = ({ formData, setFormData, t }) => {
    const season = seasonPack(formData.eventDate);
    const selected = resolveStickerPack(formData.stickerPack, formData.eventDate);
    // Le thème du mois reste "pas de choix" ('') : il suit la date si elle change
    const choose = (id) => setFormData(prev => ({ ...prev, stickerPack: id === season.id ? '' : id }));

    const PackCard = ({ p }) => {
        const on = p.id === selected.id;
        const isSeason = p === season;
        const ring = on
            ? 'border-[#BE2A55] bg-pink-50 shadow-md'
            : isSeason ? 'border-dashed border-[#BE2A55]/60 bg-pink-50/40 hover:border-[#BE2A55]' : 'border-gray-100 bg-white hover:border-pink-200';
        return (
            <button
                type='button' onClick={() => choose(p.id)} aria-pressed={on}
                className={`relative text-left rounded-2xl border-2 p-3 transition-all ${ring}`}
            >
                {p.month && (
                    <p className={`text-[10px] font-black uppercase tracking-widest mb-1.5 pr-5 ${isSeason ? 'text-[#BE2A55]' : 'text-gray-400'}`}>
                        {monthName(p.month)}{isSeason && ` · ${t('step2.stickers.your_month')}`}
                    </p>
                )}
                <div className='grid grid-cols-4 gap-1 mb-2'>
                    {[1, 2, 3, 4].map(n => (
                        <img key={n} src={stickerThumb(p, n)} alt='' loading='lazy' className='w-full aspect-square object-contain' />
                    ))}
                </div>
                <p className='text-xs font-black text-gray-900 leading-tight pr-4'>{t(stickerThemeKey(p))}</p>
                <p className='text-[10px] font-bold uppercase tracking-widest mt-0.5 text-gray-400'>{t('step2.stickers.count', { n: p.count })}</p>
                {on && <Check className='absolute top-2 right-2 w-4 h-4 text-[#BE2A55]' />}
            </button>
        );
    };

    const Group = ({ title, packs }) => (
        <section className='space-y-3'>
            <h4 className='text-[11px] font-black uppercase tracking-widest text-gray-500'>{title}</h4>
            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3'>
                {packs.map(p => <PackCard key={p.id} p={p} />)}
            </div>
        </section>
    );

    return (
        <div className='bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6'>
            <div>
                <h3 className='text-xl font-black text-gray-900 flex items-center gap-3'>
                    <Smile className='text-[#BE2A55]' /> {t('step2.stickers.title')}
                </h3>
                <p className='text-sm text-gray-500 mt-1'>{t('step2.stickers.desc')}</p>
            </div>

            <Group title={t('step2.stickers.months')} packs={MONTH_PACKS} />
            <Group title={t('step2.stickers.themes')} packs={THEME_PACKS} />

            {/* Le pack retenu, en entier : ce que les invités auront à l'écran */}
            <div className='rounded-3xl bg-gray-50 border border-gray-100 p-5'>
                <p className='text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3'>
                    {t('step2.stickers.selected', { theme: t(stickerThemeKey(selected)) })}
                </p>
                <div className='grid grid-cols-5 sm:grid-cols-7 md:grid-cols-10 gap-2'>
                    {Array.from({ length: selected.count }, (_, i) => (
                        <img key={`${selected.id}-${i}`} src={stickerThumb(selected, i + 1)} alt='' loading='lazy' className='w-full aspect-square object-contain' />
                    ))}
                </div>
            </div>
        </div>
    );
};

/**
 * "Plus de details" : lien a la fin du texte de presentation, qui ouvre la fiche
 * complete du modele (photos + arguments + caracteristiques).
 * La carte est un <button> avec overflow-hidden : la fiche ne peut pas vivre
 * dedans, elle est rendue par Step2Config, a la racine de l'etape.
 */
const specsLinkColors = {
    yellow: 'text-yellow-600 decoration-yellow-300',
    blue: 'text-blue-600 decoration-blue-300',
    purple: 'text-purple-600 decoration-purple-300',
    pink: 'text-pink-600 decoration-pink-300'
};

const SpecsLink = ({ color, onOpen, t }) => (
    <span
        role='button' tabIndex={0} aria-label={t('step2.specs.aria')}
        onClick={onOpen}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onOpen(e); }}
        className={`mt-3 inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-wider cursor-pointer underline decoration-2 underline-offset-4 transition-opacity hover:opacity-60 ${specsLinkColors[color] || specsLinkColors.blue}`}
    >
        {t('step2.specs.more')}
        <ChevronRight className='h-3.5 w-3.5' />
    </span>
);

// useLayoutEffect previent d'un rendu serveur, et la fiche n'existe qu'apres un clic.
const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * Fiche modele en popup : galerie photo, argumentaire, caracteristiques et CTA.
 * Sans "band", elle est en position:fixed, donc centree sur l'ecran du visiteur.
 * Avec "band" (cas de l'iframe WordPress, ou le cadre fait toute la hauteur du
 * tunnel et ou position:fixed se calerait hors de l'ecran), elle est posee en
 * absolu et centree dans la bande reellement visible.
 */
const SpecsModal = ({ model, band, onClose, onSelect, t }) => {
    const [shot, setShot] = useState(0);
    // Paysage : on remplit le cadre. Portrait : on garde la borne entiere.
    const [fit, setFit] = useState('cover');
    const panelRef = useRef(null);
    const [top, setTop] = useState(band ? band.top + 16 : 0);

    useEffect(() => { setShot(0); }, [model?.id]);

    useIsoLayoutEffect(() => {
        if (!band || !panelRef.current) return;
        const h = panelRef.current.offsetHeight;
        setTop(band.top + Math.max(16, (band.height - h) / 2));
    }, [band && band.top, band && band.height, model?.id]);

    useEffect(() => {
        const onKey = (e) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [onClose]);

    if (!model) return null;

    const lines = String(model.specs || '').split(/\r?\n/).filter(Boolean);
    const images = (model.images || []).filter(Boolean);

    const panel = (
        <div ref={panelRef} className='relative w-full max-w-3xl overflow-hidden rounded-[2rem] bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200'>
                    <button
                        type='button' onClick={onClose} aria-label={t('step2.specs.close')}
                        className='absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-gray-500 shadow-lg backdrop-blur transition-colors hover:bg-white hover:text-gray-900'
                    >
                        <X className='h-5 w-5' />
                    </button>

                    {images.length > 0 && (
                        <div className='relative h-56 w-full bg-gradient-to-b from-gray-50 to-gray-100 sm:h-72'>
                            {fit === 'contain' && (
                                <img src={images[shot]} alt='' aria-hidden='true' className='absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-2xl' />
                            )}
                            <img
                                src={images[shot]} alt={model.name}
                                onLoad={(e) => setFit(e.target.naturalWidth >= e.target.naturalHeight ? 'cover' : 'contain')}
                                className={`relative h-full w-full ${fit === 'cover' ? 'object-cover' : 'object-contain'}`}
                            />
                            {images.length > 1 && (
                                <div className='absolute bottom-3 left-3 flex gap-2'>
                                    {images.map((src, i) => (
                                        <button
                                            key={src} type='button' onClick={() => setShot(i)}
                                            className={`h-12 w-16 overflow-hidden rounded-lg border-2 bg-white transition-all ${i === shot ? 'border-[#BE2A55] shadow-lg' : 'border-white opacity-60 hover:opacity-100'}`}
                                        >
                                            <img src={src} alt='' className='h-full w-full object-cover' />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    <div className='p-6 sm:p-8'>
                        <h3 className='text-2xl font-black text-gray-900 sm:text-3xl'>{model.name}</h3>
                        {model.subtitle && (
                            <p className={`mt-1 text-[11px] font-black uppercase tracking-widest ${(specsLinkColors[model.hoverColor] || specsLinkColors.blue).split(' ')[0]}`}>
                                {model.subtitle}
                            </p>
                        )}
                        <p className='mt-4 text-sm leading-relaxed text-gray-600'>{model.desc}</p>

                        {lines.length > 0 && (
                            <>
                                <p className='mt-7 mb-3 text-[10px] font-black uppercase tracking-widest text-gray-400'>{t('step2.specs.title')}</p>
                                <ul className='grid gap-2.5 sm:grid-cols-2'>
                                    {lines.map((line, i) => (
                                        <li key={i} className='flex gap-2 text-xs leading-snug text-gray-700'>
                                            <Check className='mt-0.5 h-3.5 w-3.5 shrink-0 text-[#BE2A55]' />
                                            <span>{line}</span>
                                        </li>
                                    ))}
                                </ul>
                            </>
                        )}

            <button
                type='button' onClick={() => onSelect(model.id)}
                className='mt-8 w-full rounded-2xl bg-[#BE2A55] px-6 py-4 text-sm font-black uppercase tracking-widest text-white shadow-lg transition-transform hover:scale-[1.01]'
            >
                {t('step2.specs.choose')}
            </button>
            </div>
        </div>
    );

    if (!band) {
        return (
            <div className='fixed inset-0 z-50 overflow-y-auto overscroll-contain'>
                <div className='fixed inset-0 bg-gray-900/60 backdrop-blur-sm animate-in fade-in duration-200' onClick={onClose} />
                <div className='relative flex min-h-full items-center justify-center p-4'>{panel}</div>
            </div>
        );
    }

    return (
        <div className='absolute inset-0 z-50'>
            <div className='absolute inset-0 bg-gray-900/60 backdrop-blur-sm animate-in fade-in duration-200' onClick={onClose} />
            <div className='absolute left-0 right-0 flex justify-center px-4' style={{ top }}>{panel}</div>
        </div>
    );
};


/**
 * Composant générique pour une carte de modèle de borne
 */
const ModelCard = ({
    id, isSelected, onSelect, image, name, desc, badge, tagline,
    subtitle, hoverColor = "blue", icon: Icon, isUnlimited = false,
    priceContent, extraInfo, priceDisplayType = "None", specs, t, onOpenSpecs
}) => {

    const handleOpenSpecs = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (onOpenSpecs) onOpenSpecs({ id, name, subtitle, desc, specs, hoverColor }, e);
    };

    const subtitleColors = {
        yellow: 'text-yellow-600',
        blue: 'text-blue-600',
        purple: 'text-purple-600',
        pink: 'text-pink-600'
    };

    const borderClasses = {
        yellow: 'hover:border-yellow-400',
        blue: 'hover:border-blue-500',
        purple: 'hover:border-purple-500',
        pink: 'hover:border-pink-500'
    };

    return (
        <button
            onClick={() => onSelect(id)}
            className={`group text-left bg-white border-2 rounded-[2.5rem] overflow-hidden transition-all hover:shadow-2xl w-full max-w-sm mx-auto flex flex-col ${isSelected ? 'border-[#BE2A55] shadow-lg' : `border-gray-100 ${borderClasses[hoverColor] || borderClasses.blue}`
                }`}
        >
            <div className='relative h-52 w-full overflow-hidden bg-gray-100'>
                <img src={image} className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500' alt={name} />

                {badge && (
                    <div className={`absolute top-4 right-4 text-black px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter shadow-lg ${hoverColor === 'yellow' ? 'bg-yellow-400' : 'bg-white/90'}`}>
                        {badge}
                    </div>
                )}

                {isUnlimited && (
                    <div className='absolute top-4 right-4 bg-white/90 backdrop-blur-md shadow-sm border border-pink-100 px-3 py-1.5 rounded-full flex items-center gap-2'>
                        <Printer className='w-3 h-3 text-pink-600' />
                        <span className='text-[10px] font-black text-pink-600 uppercase tracking-widest'>{t('step2.badge.unlimited')}</span>
                    </div>
                )}

                {tagline && (
                    <div className='absolute bottom-4 right-4 bg-white/90 backdrop-blur shadow-xl px-3 py-1 rounded-full flex items-center gap-2'>
                        {Icon && <Icon className={`w-3 h-3 ${hoverColor === 'yellow' ? 'text-blue-600' : `text-${hoverColor}-600`} fill-current`} />}
                        <span className='text-[10px] font-black text-gray-900 uppercase tracking-widest'>{tagline}</span>
                    </div>
                )}
            </div>

            <div className='p-6 flex-1 flex flex-col w-full'>
                <h4 className='font-black text-gray-900 text-2xl'>{name}</h4>

                {subtitle && (
                    <p className={`text-[10px] font-black uppercase tracking-widest mt-1 mb-2 ${subtitleColors[hoverColor] || 'text-gray-600'}`}>
                        {subtitle}
                    </p>
                )}

                <div className='flex-1 mt-2'>
                    <p className='text-xs text-gray-500'>{desc}</p>
                    {specs && <SpecsLink color={hoverColor} onOpen={handleOpenSpecs} t={t} />}
                </div>

                <span className='block mb-6' />

                {/* Condition sur le flag priceDisplayType pour afficher ou non l'estimation budgétaire */}
                {priceDisplayType !== "None" && (
                    <div className='flex flex-col border-t border-gray-50 pt-4'>
                        {priceContent}
                        {extraInfo}
                    </div>
                )}
            </div>
        </button>
    );
};

export const Step2Config = ({ formData, setFormData, customColor, pricingData, isPartnerClient, priceDisplayType, t, site, zone }) => {
    // Hors zone de livraison (retrait seulement) : pas de Signature ni de 360, livrés et installés par nos soins
    const pickupOnly = zone?.status === 'pickup_only';
    const models = pickupOnly
        ? Object.fromEntries(Object.entries(site.models).filter(([id]) => id !== 'Signature' && id !== '360'))
        : site.models;
    const opts = site.options;
    const configSectionRef = useRef(null);
    const rootRef = useRef(null);

    const [specsModal, setSpecsModal] = useState(null);

    // Page seule : la fiche est en position:fixed, donc centree sur l'ecran, d'ou
    // qu'on ait clique. Dans l'iframe WordPress c'est impossible : le cadre fait
    // toute la hauteur du tunnel, un element fixe se centrerait sur cette hauteur
    // et non sur l'ecran. On mesure donc la bande reellement visible avec un
    // IntersectionObserver, qui tient compte du decoupage par la page parente.
    const openSpecs = (model, e) => {
        const full = { ...model, images: machineGallery[model.id] || [] };
        const root = rootRef.current;
        const inFrame = typeof window !== 'undefined' && window.self !== window.top;

        if (!inFrame || !root || typeof IntersectionObserver === 'undefined') {
            setSpecsModal({ model: full, band: null });
            return;
        }

        // Position d'attente : la carte cliquee, forcement a l'ecran.
        const card = e.currentTarget.closest('button') || e.currentTarget;
        const cardRect = card.getBoundingClientRect();
        setSpecsModal({
            model: full,
            band: { top: cardRect.top - root.getBoundingClientRect().top, height: cardRect.height }
        });

        const io = new IntersectionObserver(([entry]) => {
            io.disconnect();
            const visible = entry && entry.intersectionRect;
            if (!visible || !visible.height) return;
            const top = visible.top - root.getBoundingClientRect().top;
            setSpecsModal(prev => (prev ? { ...prev, band: { top, height: visible.height } } : prev));
        }, { threshold: 0 });
        io.observe(root);
    };

    useEffect(() => {
        if (formData.model && configSectionRef.current) {
            configSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, [formData.model]);

    if (!pricingData || !pricingData.unitaryPrices) {
        return <div className='text-center py-10 text-gray-500'>{t('common.loading')}</div>;
    }

    const { priceSuffix, unitaryPrices } = pricingData;
    const priceTransformer = (priceHT) => (priceSuffix === 'TTC' ? (priceHT * site.vatRate) : priceHT);
    const money = (priceHT) => formatMoney(site, priceTransformer(priceHT));

    const PriceDisplay = ({ modelId }) => {
        const modelData = models[modelId];
        if (!modelData) return null;
        const isPrestige = modelId === 'Signature' || modelId === '360';

        const unitPrice = unitaryPrices[modelId] || modelData.priceHT;
        const unitDelivery = unitaryPrices[`deliv_${modelId}`] || modelData.delivery || 0;

        const totalBase = priceTransformer(unitPrice + (isPrestige ? unitDelivery : 0));

        // NOUVEAU : Affichage PRIX RÉEL
        if (priceDisplayType === 'RealPrice') {
            return (
                <div className='flex flex-col'>
                    <span className='text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-2'>
                        {t('step2.price_per_day')} {isPrestige && t('step2.delivery.incl')}
                    </span>
                    <div className='flex items-baseline text-gray-900'>
                        <span className='text-3xl font-black'>{formatMoney(site, totalBase)}</span>
                        <span className='ml-2 text-xl font-bold'>{t(`price.suffix.${priceSuffix}`)}</span>
                    </div>
                </div>
            );
        }

        // Affichage FOURCHETTE (Range)
        const min = Math.floor((totalBase * 0.9) / 5) * 5;
        const max = Math.ceil((totalBase * 1.125) / 5) * 5;

        return (
            <div className='flex flex-col'>
                <span className='text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-2'>
                    {t('step2.budget.est')} {isPrestige && t('step2.delivery.incl')}
                </span>
                <div className='flex items-baseline text-gray-900'>
                    <span className='font-light text-lg mr-2'>{t('common.between')}</span>
                    <span className='text-3xl font-black'>{formatMoney(site, min)}</span>
                    <span className='font-light text-lg mx-2'>{t('common.and')}</span>
                    <span className='text-3xl font-black'>{formatMoney(site, max)}</span>
                    <span className='ml-2 text-xl font-bold'>{t(`price.suffix.${priceSuffix}`)}</span>
                </div>
            </div>
        );
    };

    const handleChange = (field, value) => setFormData(prev => ({ ...prev, [field]: value }));

    const handleModelSelect = (id) => {
        const included = models[id]?.includedPrintsPerPhoto || 1;
        setFormData(prev => ({
            ...prev,
            model: id,
            // Borne à exemplaires inclus (CineBooth 300) : pas au-delà de ce qui est inclus
            proImpressions: included > 1 ? Math.min(prev.proImpressions || 1, included) : prev.proImpressions,
            delivery: (id === 'Signature' || id === '360') ? true : prev.delivery,
            proAnimationHours: id === '360' ? '3' : 'none',
            proFondIA: false,
            proRGPD: false
        }));

        // 2. On force la réduction côté WordPress
        window.parent.postMessage({ type: 'setHeight', height: 100 }, '*');

        setTimeout(() => {
            if (typeof window !== 'undefined') {
                const mainApp = document.querySelector('.max-w-4xl');
                if (mainApp) {
                    const newHeight = mainApp.offsetHeight + 60;
                    console.log("📤 Step2Config -> Nouvelle Hauteur rectifiée :", newHeight);

                    // On envoie la VRAIE hauteur
                    window.parent.postMessage({ type: 'setHeight', height: newHeight }, '*');

                    // AJOUT : On demande au parent de remonter tout en haut de l'iFrame
                    window.parent.postMessage({ type: 'scrollToTop' }, '*');

                    // 3. On redonne la main à l'Observer après un délai de sécurité
                    setTimeout(() => {
                        window.postMessage({ type: 'endManualResize' }, '*');
                    }, 500);
                }
            }
        }, 250);
    };



    const isFreeTemplate = !formData.isPro || (formData.isPro && unitaryPrices.template === 0);

    useEffect(() => {
        if (isFreeTemplate && formData.templateTool !== true) {
            setFormData(prev => ({ ...prev, templateTool: true }));
        }
    }, [isFreeTemplate, formData.templateTool, setFormData]);

    const isSignature = formData.model === 'Signature';
    const is360 = formData.model === '360';
    const isMultiDay = formData.eventDuration > 1;
    // Exemplaires par photo inclus dans la borne choisie (CineBooth 300 : 3)
    const includedPrints = models[formData.model]?.includedPrintsPerPhoto || 1;
    // Bornes réservées aux commerciaux : calculette seulement, hors partenaires à tarif négocié
    const showSalesOnly = formData.isCalculatorMode && !isPartnerClient && models['300']?.salesOnly;

    // Nombre de cartes CineBooth affichées (partenaires : Illimité seul) → nombre de colonnes
    const essentialCount = isPartnerClient ? 1 : ['numerique', '150', 'illimite'].filter(id => models[id]).length;
    const GRID_COLS = { 1: 'md:grid-cols-1', 2: 'md:grid-cols-2', 3: 'md:grid-cols-3' };

    const machineImages = {
        numerique: '/images/machines/PAYSAGE_CineBooth_Digital-min.jpg',
        150: '/images/machines/PAYSAGE_CineBooth_2-min.png',
        illimite: '/images/machines/PAYSAGE_Starbooth_Pro-min.png',
        Signature: '/images/machines/PAYSAGE_Signature_Gala_6-min.png',
        360: '/images/machines/PAYSAGE_Videobooth_360_4-min.png'
    };

    // Photos de la fiche detaillee : plusieurs vues quand on en a.
    const machineGallery = {
        numerique: ['/images/machines/PAYSAGE_CineBooth_Digital-min.jpg'],
        150: ['/images/machines/PAYSAGE_CineBooth_2-min.png'],
        illimite: ['/images/machines/PAYSAGE_Starbooth_Pro-min.png', '/images/machines/PORTRAIT_Starbooth_Pro_3-min.png'],
        Signature: ['/images/machines/PAYSAGE_Signature_Gala_6-min.png'],
        360: ['/images/machines/PAYSAGE_Videobooth_360_4-min.png', '/images/machines/PAYSAGE_Videobooth_360_3-min.png']
    };

    return (
        <div ref={rootRef} className='relative space-y-12 animate-in fade-in duration-500'>
            {!formData.model ? (
                <div className='text-center'>
                    <h2 className='text-3xl font-black text-gray-900 mb-2'>{t('step2.header.title', { brand: site.brand })}</h2>
                    <p className='text-gray-500'>{t('step2.header.desc')}</p>
                    <div className='mt-6 inline-flex items-start gap-3 text-left bg-pink-50 border-2 border-[#BE2A55]/20 rounded-2xl px-5 py-4 max-w-2xl'>
                        <Clock className='w-6 h-6 text-[#BE2A55] shrink-0 mt-0.5' />
                        <div>
                            <p className='font-black text-gray-900'>{t('promo.no_time_limit.title')}</p>
                            <p className='text-sm text-gray-600'>{t('promo.no_time_limit.text')}</p>
                        </div>
                    </div>
                </div>
            ) : (
                <div className='flex items-center justify-between bg-white p-4 rounded-2xl border border-gray-100 shadow-sm sticky top-0 z-10'>
                    <div className='flex items-center gap-3'>
                        <div className='bg-green-100 p-2 rounded-full'><Check className='w-5 h-5 text-green-600' /></div>
                        <div>
                            <span className='text-[10px] font-black text-gray-400 uppercase tracking-widest'>{t('step2.model.selection')}</span>
                            <h3 className='font-black text-gray-900 leading-tight'>{models[formData.model]?.name}</h3>
                        </div>
                    </div>
                    <button onClick={() => handleChange('model', '')} className='flex items-center text-sm font-bold text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-xl'>
                        <RefreshCcw className='w-4 h-4 mr-2' /> {t('step2.modify')}
                    </button>
                </div>
            )}

            {!formData.model && (
                <div className='space-y-12'>

                    {/* SECTION ESSENTIELLE (3 Colonnes) */}
                    <section>
                        <h3 className='text-xl font-black text-gray-800 mb-6 flex items-center gap-3'>
                            <Zap className='text-yellow-600' /> {t('step2.collection.essential')}
                        </h3>
                        {/* Petite astuce : on adapte les colonnes s'il n'y a qu'une seule carte pour les partenaires */}
                        <div className={`grid grid-cols-1 ${GRID_COLS[essentialCount] || 'md:grid-cols-3'} gap-6`}>

                            {/* CineBooth Digital : UNIQUEMENT POUR LES CLIENTS CLASSIQUES */}
                            {!isPartnerClient && models.numerique && (
                                <ModelCard
                                    specs={t('step2.specs.numerique')} t={t} onOpenSpecs={openSpecs} id="numerique" image={machineImages.numerique} hoverColor="yellow"
                                    name={t('step2.model.digital.name')} desc={t('step2.model.digital.desc')}
                                    badge={t('step2.badge.digital')} tagline={t('step2.badge.pro')} icon={Star}
                                    subtitle={t('step2.model.digital.tagline')}
                                    onSelect={handleModelSelect} priceContent={<PriceDisplay modelId="numerique" />}
                                    extraInfo={<><span className='text-[11px] text-gray-400 font-medium mt-1'>{t('step2.degressive')}</span><span className='text-[11px] text-gray-400 font-medium mt-1'>{t('step2.dynamic_pricing')}</span></>}
                                    priceDisplayType={priceDisplayType}
                                />
                            )}

                            {/* CineBooth 150 : UNIQUEMENT POUR LES CLIENTS CLASSIQUES */}
                            {!isPartnerClient && models['150'] && (
                                <ModelCard
                                    specs={t('step2.specs.150')} t={t} onOpenSpecs={openSpecs} id="150" image={machineImages['150']} hoverColor="yellow"
                                    name={t('step2.model.150.name')} desc={t('step2.model.150.desc')}
                                    badge={t('step2.badge.150prints')}
                                    subtitle={t('step2.model.150.tagline')}
                                    onSelect={handleModelSelect} priceContent={<PriceDisplay modelId="150" />}
                                    extraInfo={<><span className='text-[11px] text-gray-400 font-medium mt-1'>{t('step2.degressive')}</span><span className='text-[11px] text-gray-400 font-medium mt-1'>{t('step2.dynamic_pricing')}</span></>}
                                    priceDisplayType={priceDisplayType}
                                />
                            )}

                            {/* CineBooth Illimité : AFFICHÉ POUR TOUT LE MONDE (Clients ET Partenaires) */}
                            {models.illimite && <ModelCard
                                specs={t('step2.specs.illimite')} t={t} onOpenSpecs={openSpecs} id="illimite" image={machineImages.illimite} hoverColor="yellow" isUnlimited
                                name={t('step2.model.starbooth.name')} desc={t('step2.model.starbooth.desc')}
                                tagline={t('step2.badge.pro')} icon={Star}
                                subtitle={t('step2.model.illimite.tagline')}
                                onSelect={handleModelSelect} priceContent={<PriceDisplay modelId="illimite" />}
                                extraInfo={<><span className='text-[11px] text-gray-400 font-medium mt-1'>{t('step2.degressive')}</span><span className='text-[11px] text-gray-400 font-medium mt-1'>{t('step2.dynamic_pricing')}</span></>}
                                priceDisplayType={priceDisplayType}
                            />}
                        </div>
                    </section>

                    {/* SECTION COMMERCIAUX : CineBooth 300, calculette uniquement */}
                    {showSalesOnly && (
                        <section>
                            <h3 className='text-xl font-black text-gray-800 mb-6 flex items-center gap-3'>
                                <Printer className='text-blue-600' /> {t('step2.collection.sales')}
                            </h3>
                            <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                                <ModelCard
                                    t={t} id="300" image={machineImages['150']} hoverColor="blue"
                                    name={t('step2.model.300.name')} desc={t('step2.model.300.desc')}
                                    badge={t('step2.badge.300prints')}
                                    subtitle={t('step2.model.300.tagline')}
                                    onSelect={handleModelSelect} priceContent={<PriceDisplay modelId="300" />}
                                    extraInfo={<span className='text-[11px] text-gray-400 font-medium mt-1'>{t('step2.degressive')}</span>}
                                    priceDisplayType={priceDisplayType}
                                />
                            </div>
                        </section>
                    )}

                    {/* SECTION PRESTIGE (2 Colonnes avec Signature et 360) — seulement si le site les propose */}
                    {(models.Signature || models['360']) && <section>
                        <h3 className='text-xl font-black text-gray-800 mb-6 flex items-center gap-3'>
                            <Gem className='text-blue-600' /> {t('step2.collection.prestige')}
                        </h3>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                            {/* Modèle Signature */}
                            {models.Signature && <ModelCard
                                specs={t('step2.specs.Signature')} t={t} onOpenSpecs={openSpecs} id="Signature" image={machineImages.Signature} hoverColor="purple" isUnlimited
                                name={t('step2.model.signature.name')} desc={t('step2.model.signature.desc')}
                                tagline={t('step2.model.signature.badge')} icon={Star}
                                subtitle={t('step2.model.signature.tagline')} // Injection
                                onSelect={handleModelSelect} priceContent={<PriceDisplay modelId="Signature" />}
                                extraInfo={<><span className='text-[11px] text-gray-400 font-medium mt-1'>{t('step2.degressive')}</span><span className='text-[11px] text-gray-400 font-medium mt-1'>{t('step2.dynamic_pricing')}</span></>}
                                priceDisplayType={priceDisplayType}
                            />}

                            {/* Modèle 360 (Gère toujours le blocage multi-jours) */}
                            {!models['360'] ? null : isMultiDay ? (
                                <div className='p-6 border-2 border-gray-200 bg-gray-50 rounded-3xl flex items-center gap-4 opacity-70 grayscale'>
                                    <Ban className='text-gray-400' />
                                    <p className='text-sm font-bold text-gray-500'>{t('step2.error.360_multiday')}</p>
                                </div>
                            ) : (
                                <ModelCard
                                    specs={t('step2.specs.360')} t={t} onOpenSpecs={openSpecs} id="360" image={machineImages['360']} hoverColor="pink"
                                    name={t('step2.model.360.name')} desc={t('step2.model.360.desc')}
                                    tagline={t('step2.badge.immersion')} icon={Video}
                                    subtitle={t('step2.model.360.tagline')} // Injection
                                    onSelect={handleModelSelect} priceContent={<PriceDisplay modelId="360" />}
                                    extraInfo={<><span className='text-[10px] font-bold text-gray-500 italic mt-1'>{t('step2.model.360.setup_anim_incl')}</span><span className='text-[11px] text-gray-400 font-medium mt-1'>{t('step2.dynamic_pricing')}</span></>}
                                    priceDisplayType={priceDisplayType}
                                />
                            )}
                        </div>
                    </section>}

                    {/* On retire totalement la section Immersive qui était en dessous */}
                </div>
            )}

            {/* OPTIONS DE CONFIGURATION (S'AFFICHE APRÈS SÉLECTION) */}
            {formData.model && (
                <div ref={configSectionRef} className='space-y-10 pt-4 max-w-4xl mx-auto'>
                    {/* Logistique, Template, IA, Impressions, etc. (Code inchangé) */}
                    <div className='bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6'>
                        <h3 className='text-xl font-black text-gray-900'>{t('step2.logistics.title')}</h3>
                        {(isSignature || is360) ? (
                            <div className='bg-purple-50 border-2 border-purple-100 p-6 rounded-3xl flex items-center justify-between'>
                                <div className='flex gap-4'>
                                    <Truck className='text-purple-600' />
                                    <div>
                                        <p className='font-black text-gray-900'>{t('step2.logistics.pro_setup')}</p>

                                        {pricingData.axonautData?.supplementKilometrique > 0 ? (
                                            <p className='text-[11px] text-purple-800 font-medium italic mt-1'>
                                                {t('step2.logistics.prestige_km', { price: money(pricingData.axonautData.supplementKilometrique) })}
                                            </p>
                                        ) : (
                                            <p className='text-[10px] text-purple-700 font-black uppercase tracking-widest mt-1'>
                                                {t('step2.logistics.pro_badge')}
                                            </p>
                                        )}
                                        {isSignature && (
                                            <p className='text-[11px] text-purple-800 font-bold mt-1 flex items-center gap-1'>
                                                <Clock className='w-3 h-3' /> {t('step2.logistics.flexible_times')}
                                            </p>
                                        )}
                                    </div>
                                </div>
                                <span className='font-black text-purple-700 text-lg'>
                                    {pricingData.axonautData?.supplementKilometrique > 0
                                        ? `+${money(pricingData.axonautData.supplementKilometrique)}`
                                        : t('common.included')}
                                </span>
                            </div>
                        ) : pickupOnly ? (
                            <div className='bg-green-50 border-2 border-green-600 p-6 rounded-[2rem] flex items-center gap-4'>
                                <Package className='w-8 h-8 text-green-600 shrink-0' />
                                <div>
                                    <p className='font-black text-gray-800 text-lg'>{t('step2.logistics.pickup', { place: site.pickup?.place })}</p>
                                    <p className='text-gray-600 font-medium text-xs mt-1'>{t('zone.pickup_only.text', { km: Math.round(zone.distanceKm), place: site.pickup?.place })}</p>
                                </div>
                            </div>
                        ) : !site.delivery.allowPickup ? (
                            <div className='bg-blue-50 border-2 border-blue-600 p-6 rounded-[2rem] flex items-center gap-4'>
                                <Truck className='w-8 h-8 text-blue-600 shrink-0' />
                                <div>
                                    <p className='font-black text-gray-800 text-lg'>{t('step2.logistics.delivery')}</p>
                                    <p className='text-blue-600 font-bold text-sm mt-1'>{t('step2.logistics.included_radius', { km: site.delivery.freeRadiusKm })}</p>
                                    <p className='text-gray-600 font-medium text-xs mt-1 flex items-center gap-1'><Clock className='w-3 h-3' /> {t('step2.logistics.flexible_times')}</p>
                                </div>
                            </div>
                        ) : (
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                                {/* BOUTON RETRAIT (GAUCHE) */}
                                <button
                                    onClick={() => handleChange('delivery', false)}
                                    className={`p-6 border-2 rounded-[2rem] flex flex-col items-center justify-center text-center transition-all ${!formData.delivery ? 'border-green-600 bg-green-50 scale-[1.02] shadow-sm' : 'border-gray-50 bg-gray-50 hover:border-green-200'}`}
                                >
                                    <Package className={`w-8 h-8 mb-2 ${!formData.delivery ? 'text-green-600' : 'text-gray-400'}`} />
                                    <span className='font-black text-gray-800 text-lg'>{t('step2.logistics.pickup', { place: site.pickup?.place })}</span>
                                    <span className='block text-green-600 font-black mt-1'>{t('common.free')}</span>
                                </button>

                                {/* BOUTON LIVRAISON (DROITE) */}
                                <button
                                    onClick={() => handleChange('delivery', true)}
                                    className={`p-6 border-2 rounded-[2rem] flex flex-col items-center justify-center text-center transition-all ${formData.delivery ? 'border-blue-600 bg-blue-50 scale-[1.02] shadow-sm' : 'border-gray-50 bg-gray-50 hover:border-blue-200'}`}
                                >
                                    <Truck className={`w-8 h-8 mb-2 ${formData.delivery ? 'text-blue-600' : 'text-gray-400'}`} />
                                    <span className='font-black text-gray-800 text-lg'>{t('step2.logistics.delivery')}</span>
                                    <span className='block text-blue-600 font-black mt-1'>
                                        {t('step2.logistics.delivery_variable')}
                                    </span>
                                    <span className='block text-gray-500 text-xs font-medium mt-1'>
                                        {t('step2.logistics.flexible_times')}
                                    </span>
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Stickers à l'écran : packs de Paris (pas pour le 360, qui n'en a pas) */}
                    {!is360 && site.countryCode === 'fr' && (
                        <StickerPicker formData={formData} setFormData={setFormData} t={t} />
                    )}

                    <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
                        <div className={`p-6 rounded-[2rem] border-2 flex flex-col justify-between ${isFreeTemplate ? 'bg-gray-50 border-gray-200' : 'bg-indigo-50 border-indigo-100'}`}>
                            <div className='flex gap-5'>
                                <img src="/images/options/option_template.png" className='w-24 h-24 object-cover rounded-2xl' alt="Template" />
                                <div className='flex-1'>
                                    <div className='flex justify-between items-center mb-1'>
                                        <h4 className='font-black text-gray-900'>{t('step2.option.template.name')}</h4>
                                        <span className={`text-[10px] font-black px-2 py-1 rounded-full ${isFreeTemplate ? 'bg-green-100 text-green-700' : 'bg-indigo-100 text-indigo-700'}`}>{isFreeTemplate ? t('common.included') : `+${money(unitaryPrices.template)}`}</span>
                                    </div>
                                    <p className='text-xs text-gray-500'>{t('step2.option.template.desc')}</p>
                                </div>
                            </div>
                            <div className='flex justify-between items-center pt-4 border-t mt-4'>
                                <label className='text-sm font-bold text-gray-700'>{isFreeTemplate ? t('step2.option.included_label') : t('step2.option.template.activate')}</label>
                                <input type='checkbox' checked={isFreeTemplate ? true : formData.templateTool} disabled={isFreeTemplate} onChange={(e) => handleChange('templateTool', e.target.checked)} className='w-6 h-6 rounded-lg' />
                            </div>
                        </div>

                        {formData.model !== '360' && opts.aiBackgroundHT != null && (
                            <div className='p-6 rounded-[2rem] border-2 border-gray-100 bg-white shadow-sm flex flex-col justify-between'>
                                <div className='flex gap-5'>
                                    <img src="/images/options/option_IA_avant_apres.webp" className='w-24 h-24 object-cover rounded-2xl' alt="IA" />
                                    <div className='flex-1'>
                                        <div className='flex justify-between items-center mb-1'>
                                            <h4 className='font-black text-gray-900'>{t('step2.option.ia.name')}</h4>
                                            <span className='text-[10px] font-black px-2 py-1 rounded-full bg-blue-100 text-blue-700'>+{money(unitaryPrices.ia)}</span>
                                        </div>
                                        <p className='text-xs text-gray-500'>{t('step2.option.ia.desc')}</p>
                                    </div>
                                </div>
                                <div className='flex justify-between items-center pt-4 border-t mt-4'>
                                    <label className='text-sm font-bold text-gray-700'>{t('step2.option.ia.activate')}</label>
                                    <input type='checkbox' checked={formData.proFondIA} onChange={(e) => handleChange('proFondIA', e.target.checked)} className='w-6 h-6 text-blue-600 rounded-lg' />
                                </div>
                            </div>
                        )}
                    </div>

                    {formData.model !== '360' && opts.extraPrintHT != null && (
                        <div className='bg-indigo-50 p-6 rounded-[2rem] border border-indigo-100 flex flex-col md:flex-row items-center justify-between gap-6'>
                            <div className='flex gap-4'>
                                <div className='bg-white p-3 rounded-xl shadow-sm'><Printer className='text-indigo-600' /></div>
                                <div><h4 className='font-black text-gray-900'>{t('step2.option.prints.name')}</h4><p className='text-xs text-indigo-800 mt-1'>{t('step2.option.prints.desc')}</p></div>
                            </div>
                            <select value={formData.proImpressions} onChange={(e) => handleChange('proImpressions', parseInt(e.target.value))} className='w-full md:w-auto px-4 py-3 rounded-xl bg-white font-bold'>
                                <option value={1}>{t('step2.option.prints.1print')}</option>
                                {includedPrints > 1
                                    ? Array.from({ length: includedPrints - 1 }, (_, i) => i + 2).map(n => <option key={n} value={n}>{t('step2.option.prints.nprints_incl', { n })}</option>)
                                    : [2, 3, 4, 5].map(n => <option key={n} value={n}>{t('step2.option.prints.nprints', { n, p: money(unitaryPrices.impressionSup * (n - 1)), s: t(`price.suffix.${priceSuffix}`) })}</option>)}
                            </select>
                        </div>
                    )}

                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        {formData.delivery && opts.animation && (
                            <div className='bg-gray-50 p-6 rounded-[2rem]'>
                                <label className='block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4'>{t('step2.option.anim.label')}</label>
                                {isMultiDay ? (
                                    <div className="p-4 bg-red-50 text-red-700 text-[11px] font-bold rounded-2xl flex items-center italic"><Ban className="w-4 h-4 mr-2" /> {t('step2.error.anim_multiday')}</div>
                                ) : (
                                    <select value={formData.proAnimationHours} onChange={e => handleChange('proAnimationHours', e.target.value)} className='w-full px-4 py-4 border-none rounded-2xl bg-white shadow-sm font-bold text-gray-900 text-sm'>
                                        {is360 ? (
                                            <><option value={3}>{t('step2.option.anim.360_3h')}</option>
                                                {[4, 5, 6, 7, 8].map(h => <option key={h} value={h}>{t('step2.option.anim.nh', { h, p: money((h - 3) * 90), s: t(`price.suffix.${priceSuffix}`) })}</option>)}</>
                                        ) : (
                                            <><option value='none'>{t('step2.option.anim.none')}</option>
                                                {[1, 2, 3, 4, 5, 6, 7, 8].map(h => <option key={h} value={h}>{t('step2.option.anim.nh', { h, p: money(h * 45), s: t(`price.suffix.${priceSuffix}`) })}</option>)}</>
                                        )}
                                    </select>
                                )}
                            </div>
                        )}
                        {is360 ? (
                            <div className='flex items-center justify-between bg-pink-50 p-6 rounded-[2rem] border border-pink-100'>
                                <div><div className='flex items-center gap-3 mb-1'><Music className='text-pink-600' /><span className='font-bold text-sm'>{t('step2.option.speaker.name')}</span></div><p className='text-[10px] text-pink-800 ml-8 max-w-[200px]'>{t('step2.option.speaker.desc')}</p></div>
                                <div className='flex items-center gap-3'><span className='font-black text-pink-600 text-sm'>+{money(unitaryPrices.speaker)}</span><input type='checkbox' checked={formData.optionSpeaker} onChange={(e) => handleChange('optionSpeaker', e.target.checked)} className='w-7 h-7 rounded-lg text-pink-600' /></div>
                            </div>
                        ) : (
                            formData.isPro && opts.rgpdHT != null && (
                                <div className='flex items-center justify-between bg-indigo-50 p-6 rounded-[2rem] border border-indigo-100'>
                                    <div><div className='flex items-center gap-3 mb-1'><Star className='text-indigo-600 fill-current' /><span className='font-bold text-sm text-indigo-900'>{t('step2.option.rgpd.name')}</span></div><p className='text-[10px] text-indigo-800 ml-8 max-w-[200px]'>{t('step2.option.rgpd.desc')}</p></div>
                                    <div className='flex items-center gap-3'><span className='font-black text-indigo-600 text-sm'>+{money(unitaryPrices.rgpd)}</span><input type='checkbox' checked={formData.proRGPD} onChange={(e) => handleChange('proRGPD', e.target.checked)} className='w-7 h-7 rounded-lg text-indigo-600' /></div>
                                </div>
                            )
                        )}
                    </div>
                </div>
            )}

            {specsModal && (
                <SpecsModal
                    model={specsModal.model} band={specsModal.band} t={t}
                    onClose={() => setSpecsModal(null)}
                    onSelect={(id) => { setSpecsModal(null); handleModelSelect(id); }}
                />
            )}
        </div>
    );
};