// src/services/axonautService.js

import {
    AXONAUT_THEMES_MAPPING,
    AXONAUT_THEME_CHORUS,
    AXONAUT_FIXED_DEFAULTS,
    N8N_PROXY_URL,
    PRICING_STRATEGY,
    TEMPLATE_TOOL_PRO_PRICE_HT
} from '../constants';

import { locales, INTL_LOCALE } from '../locales';
import { STICKER_PACKS, stickerThemeKey } from '../stickerPacks';
import { buildFrenchVatNumber } from './siren';


/**
 * Fonction utilitaire pour formater une date en RFC3339 (requis par Axonaut).
 */
const toRfc3339 = (date) => {
    const isoString = date.toISOString();
    const offset = date.getTimezoneOffset();
    const sign = offset <= 0 ? '+' : '-';
    const hours = Math.floor(Math.abs(offset) / 60).toString().padStart(2, '0');
    const minutes = (Math.abs(offset) % 60).toString().padStart(2, '0');
    return isoString.replace(/\.\d{3}Z$/, `${sign}${hours}:${minutes}`);
};

export function generateAxonautThirdPartyBody(formData, lang = 'fr') {
    const isPro = formData.isPro;
    const streetOnly = formData.billingStreet || formData.deliveryStreet;
    const zipCode = formData.billingZipCode || formData.deliveryZipCode;
    const city = formData.billingCity || formData.deliveryCity;

    const [firstName, ...lastNameParts] = formData.fullName.split(' ').filter(Boolean);
    const lastName = lastNameParts.join(' ') || firstName || '';

    let thirdPartyBody = {
        name: isPro ? formData.companyName : formData.fullName,
        address_street: streetOnly || 'Adresse non spécifiée',
        address_zip_code: zipCode || '',
        address_city: city || '',
        address_country: '',
        is_prospect: true,
        is_customer: false,
        isB2C: !isPro,
        currency: "EUR",
        // Axonaut ne propose pas le polonais pour ses modèles de documents : en-têtes du devis en anglais, lignes en polonais
        language: lang === 'pl' ? 'en' : lang,
        business_manager: AXONAUT_FIXED_DEFAULTS.commercial,
        categories: ["PHOTOBOOTH PARIS"],
    };

    if (isPro) {
        thirdPartyBody.address_contact_name = formData.fullName;

        if (formData.siren) {
            thirdPartyBody.siret = formData.siren;

            const vatNumber = buildFrenchVatNumber(formData.siren);
            if (vatNumber) {
                thirdPartyBody.intracommunity_number = vatNumber;
            }
        }

    } else {
        thirdPartyBody.employees = [
            {
                firstname: firstName,
                lastname: lastName,
                email: formData.email,
                cellphoneNumber: formData.phone,
                is_billing_contact: true
            }
        ];
    }

    return thirdPartyBody;
}

export const createAxonautThirdParty = async (formData, lang) => {
    const thirdPartyBody = generateAxonautThirdPartyBody(formData, lang);
    const PROXY_URL = '/api/create-thirdparty';

    console.log("SERVICE: Envoi Tiers...", JSON.stringify(thirdPartyBody, null, 2));

    try {
        const response = await fetch(PROXY_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(thirdPartyBody),
        });

        const data = await response.json();

        if (!response.ok) throw new Error(data.details?.message || data.error || "Erreur création tiers");
        if (!data.id) throw new Error("ID manquant retour Axonaut");

        console.log(`✅ SERVICE: Tiers OK. ID: ${data.id}`);

        return { companyId: data.id };

    } catch (error) {
        console.warn(`SERVICE: Erreur Tiers (${error.message}). Utilisation ID fallback.`);
        return { companyId: formData.isPro ? 99999999 : 88888888 };
    }
}

/**
 * Traducteur interne pour le service
 */
const t = (key, lang, vars = {}) => {
    let text = locales[key]?.[lang] || locales[key]?.['fr'] || key;
    Object.entries(vars).forEach(([k, v]) => text = text.replace(`{${k}}`, v));
    return text;
};

/** Paragraphe « stickers » du devis : le pack choisi par le client, sinon le thème du mois
 *  de l'événement (packs : France seulement). */
function descriptionStickers(dateEvenement, pays, lang, stickerPack) {
    const base = t('axonaut.desc.digital_props', lang);
    const choisi = pays === 'fr' && stickerPack && STICKER_PACKS.find(p => p.id === stickerPack);
    if (choisi) return `${base} ${t('axonaut.desc.stickers_chosen', lang, { theme: t(stickerThemeKey(choisi), lang) })}`;
    const [annee, mois] = (dateEvenement || '').split('-').map(Number);
    const cle = `stickers.theme.${mois}`;
    if (pays !== 'fr' || !locales[cle]?.[lang]) return base;
    const nomMois = new Intl.DateTimeFormat(INTL_LOCALE[lang], { month: 'long' }).format(new Date(annee, mois - 1, 1));
    return `${base} ${t('axonaut.desc.stickers_theme', lang, { mois: nomMois, theme: t(cle, lang) })}`;
}

export function generateAxonautQuotationBody(inputs, companyId, lang = 'fr') {
    const TVA_RATE_DEC = 20.0;
    const {
        nomBorne, prixMateriel, prixMaterielBrut, remiseMateriel, prixTemplate, prixLivraison, nombreMachine,
        supplementKilometrique, supplementLivraisonDifficile, supplementImpression, supplementImpressionBrut,
        remiseImpression, supplementAnimation, commercial, dateEvenement,
        adresseLivraisonComplete, nombreJours, templateInclus, livraisonIncluse,
        acomptePct, nombreTirages, heuresAnimations, distanceKm, optionFondIA, optionRGPD, optionSpeaker,
        company_address_id, discountPercent, discountComment, pays, stickerPack, chorus
    } = inputs;

    const formatDate = (dateValue) => {
        if (!dateValue) return "---";
        const [year, month, day] = dateValue.split('-');
        return `${day}/${month}/${year}`; // Toujours JJ/MM/AAAA
    };

    const productsArray = [];
    const unitDay = t(nombreJours > 1 ? 'axonaut.label.days' : 'axonaut.label.day', lang);

    // --- 1. PRESTATION DE BASE ---
    let items = [];

    // Définition des noms stricts pour la comparaison
    const nameNum = PRICING_STRATEGY['numerique'].name;
    const name150 = PRICING_STRATEGY['150'].name;
    const name300 = PRICING_STRATEGY['300'].name;
    const namePro = PRICING_STRATEGY['illimite'].name;
    const nameSig = PRICING_STRATEGY['Signature'].name;
    const name360 = PRICING_STRATEGY['360'].name;

    // Logique CineBooth (Numérique, 150, 300)
    if (nomBorne === nameNum || nomBorne === name150 || nomBorne === name300) {
        items.push(
            t('axonaut.desc.cine_base', lang)
        );

        if (nomBorne === nameNum) {
            items.push(
                t('axonaut.desc.num_only', lang)
            );
        } else if (nomBorne === name150) {
            items.push(
                t('axonaut.desc.prints_150', lang),
                nombreTirages > 1
                    ? t('axonaut.desc.prints_ncopies_incl', lang, { n: nombreTirages })
                    : t('axonaut.desc.prints_1copy', lang)
            );
        } else if (nomBorne === name300) {
            items.push(
                t('axonaut.desc.prints_300', lang),
                nombreTirages > 1
                    ? t('axonaut.desc.prints_ncopies_incl', lang, { n: nombreTirages })
                    : t('axonaut.desc.prints_1copy', lang)
            );
        }

        items.push(
            t('axonaut.desc.mail_5g', lang),
            t('axonaut.desc.download', lang),
            t('axonaut.desc.support', lang)
        );
        if (!livraisonIncluse) items.push(t('axonaut.log.pickup', lang));
    }
    // Logique StarBooth Pro
    else if (nomBorne === namePro) {
        items.push(
            t('axonaut.desc.star_base', lang),
            t('axonaut.desc.unlimited', lang),
            t('axonaut.desc.prints_1copy', lang),
            // t('axonaut.desc.sig_multi', lang, { n: nombreTirages }),
            t('axonaut.desc.mail_5g', lang),
            t('axonaut.desc.download', lang),
            t('axonaut.desc.support', lang)
        );
        if (!livraisonIncluse) items.push(t('axonaut.log.pickup', lang));
    }
    // Logique Signature
    else if (nomBorne === nameSig) {
        items.push(
            t('axonaut.desc.sig_base', lang),
            t('axonaut.desc.unlimited', lang),
            t('axonaut.desc.prints_1copy', lang),
            // t('axonaut.desc.sig_multi', lang, { n: nombreTirages }),
            t('axonaut.desc.mail_5g', lang),
            t('axonaut.desc.download', lang),
            t('axonaut.desc.support', lang)
        );
    }
    // Logique Photobooth 360
    else if (nomBorne === name360) {
        items.push(
            t('axonaut.desc.360_base', lang),
            t('axonaut.desc.360_details', lang),
            t('axonaut.desc.mail_5g', lang),
            t('axonaut.desc.download', lang),
            t('axonaut.desc.360_opt', lang),
            t('axonaut.desc.360_anim', lang)
        );
    }

    const descriptionPrestation = `
        <ul>${items.map(i => `<li><p>${i}</p></li>`).join('')}</ul>
        <p>
            <strong>${t('axonaut.label.date', lang)}</strong> : ${formatDate(dateEvenement)}<br />
            <strong>${t('axonaut.label.duration', lang)}</strong> : ${nombreJours} ${unitDay}<br />
            <strong>${t('axonaut.label.location', lang)}</strong> : ${adresseLivraisonComplete}
        </p>`;


    const quantiteBase = nombreMachine * nombreJours;
    const unitPriceBase = Math.round(100 * prixMaterielBrut / quantiteBase) / 100;
    const totalDiscountBase = Math.round(100 * remiseMateriel) / 100;

    const baseProduct = {
        "product_code": "P-BASE",
        "name": `${t('axonaut.quote.service_prefix', lang)} ${nomBorne}`,
        "price": unitPriceBase, // On envoie le prix BRUT unitaire
        "tax_rate": TVA_RATE_DEC,
        "quantity": quantiteBase,
        "description": descriptionPrestation
    };

    // Si une remise existe, on injecte le paramètre discount_flat
    if (totalDiscountBase > 0) {
        baseProduct.discount_flat = totalDiscountBase;
    }

    productsArray.push(baseProduct);

    // --- 2. LOGISTIQUE ---
    const totalSupplementLivraison = supplementKilometrique + supplementLivraisonDifficile;
    const prixLogistiqueTotal = (livraisonIncluse ? prixLivraison : 0) + totalSupplementLivraison;

    if (livraisonIncluse || totalSupplementLivraison > 0) {
        let descLog = "<ul>";
        if (livraisonIncluse) {
            if (nomBorne === PRICING_STRATEGY['Signature'].name) descLog += `<li><p>${t('axonaut.log.sig_setup', lang)}</p></li>`;
            else if (nomBorne === name360) descLog += `<li><p>${t('axonaut.log.360_setup', lang)}</p></li>`;
            else descLog += `<li><p>${t('axonaut.log.std_setup', lang)}</p></li>`;
        }
        if (supplementKilometrique > 0) descLog += `<li><p>${t('axonaut.log.km', lang, { km: Math.round(distanceKm) })}</p></li>`;
        if (supplementLivraisonDifficile > 0) descLog += `<li><p>${t('axonaut.log.hard', lang)}</p></li>`;
        descLog += "</ul>";

        productsArray.push({
            "product_code": "P-LOGISTICS",
            "name": t('axonaut.log.title', lang),
            "price": Math.round(100 * prixLogistiqueTotal) / 100,
            "tax_rate": TVA_RATE_DEC,
            "quantity": 1,
            "description": descLog
        });
    }

    // --- 3. OPTIONS (TEMPLATE, IMPRESSION, ANIM, IA, RGPD, SPEAKER) ---
    if (nomBorne !== name360) {
        productsArray.push({
            "product_code": "P-PROPS-DIGITAL",
            "name": t('axonaut.opt.digital_props', lang),
            "price": 20, // Prix affiché
            "tax_rate": TVA_RATE_DEC,
            "quantity": 1,
            "discount_flat": 20, // Remise totale pour rendre l'option offerte
            "description": descriptionStickers(dateEvenement, pays, lang, stickerPack)
        });
    }

    if (templateInclus && nomBorne !== name360) {
        const isTemplateFree = prixTemplate === 0;
        const tDesc = `<ul><li><p>${t('axonaut.opt.template_desc1', lang)}</p></li><li><p>${t('axonaut.opt.template_desc2', lang)}</p></li><li><p>${t('axonaut.opt.template_desc3', lang)}</p></li></ul><p><em>${t('axonaut.opt.template_warn', lang)}</em></p>`;

        const templateProduct = {
            "product_code": "P-TEMPLATE",
            "name": t('axonaut.opt.template', lang), // On n'ajoute plus le "(OFFERT)" dans le titre pour laisser parler la remise
            "price": isTemplateFree ? TEMPLATE_TOOL_PRO_PRICE_HT : Math.round(100 * prixTemplate) / 100,
            "tax_rate": TVA_RATE_DEC,
            "quantity": 1,
            "description": tDesc
        };

        // Si le template est censé être à 0, on lui applique la remise forfaitaire
        if (isTemplateFree) {
            templateProduct.discount_flat = TEMPLATE_TOOL_PRO_PRICE_HT;
        }

        productsArray.push(templateProduct);
    }

    if (supplementImpression > 0) {
        const extraQtyPerPhoto = nombreTirages - 1;
        const quantitePrint = nombreMachine * nombreJours * extraQtyPerPhoto;

        // On calcule le prix unitaire brut et la remise unitaire
        const unitPricePrint = Math.round(100 * supplementImpressionBrut / quantitePrint) / 100;
        const totalDiscountPrint = Math.round(100 * remiseImpression) / 100;

        const printProduct = {
            "product_code": "P-PRINT-SUP",
            "name": t('axonaut.opt.print_sup', lang),
            "price": unitPricePrint, // On envoie le prix BRUT unitaire
            "tax_rate": TVA_RATE_DEC,
            "quantity": quantitePrint,
            "description": t('axonaut.desc.sig_multi', lang, { extra: extraQtyPerPhoto, total: nombreTirages })
        };

        // Si une remise existe, on injecte le paramètre discount_flat
        if (totalDiscountPrint > 0) {
            printProduct.discount_flat = totalDiscountPrint;
        }

        productsArray.push(printProduct);
    }

    if (supplementAnimation > 0) {
        productsArray.push({ "product_code": "P-ANIMATION", "name": t('axonaut.opt.anim', lang, { h: heuresAnimations }), "price": Math.round(100 * supplementAnimation) / 100, "tax_rate": TVA_RATE_DEC, "quantity": 1, "description": "" });
    }

    if (optionFondIA > 0) {
        productsArray.push({ "product_code": "P-IA", "name": t('axonaut.opt.ia', lang), "price": Math.round(100 * optionFondIA) / 100, "tax_rate": TVA_RATE_DEC, "quantity": 1, "description": `<ul><li><p>${t('axonaut.opt.ia_desc', lang)}</p></li></ul>` });
    }

    if (optionRGPD > 0) {
        productsArray.push({ "product_code": "P-RGPD", "name": t('axonaut.opt.rgpd', lang), "price": Math.round(100 * optionRGPD) / 100, "tax_rate": TVA_RATE_DEC, "quantity": 1, "description": `<ul><li><p>${t('axonaut.opt.rgpd_desc', lang)}</p></li></ul>` });
    }

    if (optionSpeaker > 0) {
        productsArray.push({ "product_code": "P-SPEAKER", "name": t('axonaut.opt.speaker', lang), "price": Math.round(100 * optionSpeaker) / 100, "tax_rate": TVA_RATE_DEC, "quantity": 1, "description": "" });
    }

    const now = new Date();
    const expiryDate = new Date(now);
    expiryDate.setDate(now.getDate() + 14);

    const payload = {
        "company_id": companyId,
        "company_address_id": company_address_id,
        "theme_id": chorus ? AXONAUT_THEME_CHORUS : AXONAUT_THEMES_MAPPING[acomptePct],
        "business_manager": commercial,
        "online_payment": true,
        "date": toRfc3339(now),
        "expiry_date": toRfc3339(expiryDate),
        "products": productsArray
    };

    // AJOUT : Injection de la remise globale sur le devis Axonaut
    if (discountPercent > 0) {
        payload.global_discount_amount = discountPercent;
        payload.global_discount_unit_is_percent = true; // Remise en pourcentage

        if (discountComment && discountComment.trim() !== '') {
            payload.global_discount_comments = discountComment.trim();
        }
    }

    return payload;
}

/**
 * Demande de devis envoyée à /api/create-quote : seulement les choix du client.
 * Le serveur recalcule tout (src/server/quoteBuilder.js).
 */
export function quoteRequest({ formData, lang, companyId, billingAddressId, acomptePct, mode }) {
    const champs = ['eventDate', 'eventDuration', 'model', 'proAnimationHours', 'proFondIA', 'proRGPD', 'optionSpeaker',
        'delivery', 'proImpressions', 'templateTool', 'isPro', 'deliveryLat', 'deliveryLng', 'deliveryCountryCode', 'stickerPack'];
    return {
        mode,
        lang,
        companyId,
        companyAddressId: billingAddressId || null,
        form: Object.fromEntries(champs.map(c => [c, formData[c]])),
        adresseLivraison: formData.newDeliveryAddressName
            ? `${formData.newDeliveryAddressName} - ${formData.deliveryFullAddress}`
            : formData.deliveryFullAddress,
        acomptePct,
        discountPercent: formData.discountPercent || 0,
        discountComment: formData.discountComment || '',
        salesRep: formData.salesRep || '',
        chorus: !!formData.reglementChorus,
    };
}

export const sendAxonautQuotation = async (quotationBody) => {
    const PROXY_URL = '/api/create-quote';
    console.log("SERVICE: Envoi Devis (JSON)...", JSON.stringify(quotationBody, null, 2));

    try {
        const response = await fetch(PROXY_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(quotationBody),
        });
        const data = await response.json();

        if (!response.ok) throw new Error(data.error || "Erreur création devis");
        if (!data.id) throw new Error("ID manquant retour Axonaut");

        console.log(`✅ SERVICE: Devis créé avec succès. ID: ${data.id}, NUMBER: ${data.number}`);

        return data;
    } catch (error) {
        console.error("SERVICE: Erreur critique envoi devis", error);
        throw new Error(`Erreur envoi devis: ${error.message}`);
    }
}

export const createAxonautEvent = async (quotationId, companyId, customerEmail, formFillerEmail, publicLink, lang = 'fr', acomptePct = AXONAUT_FIXED_DEFAULTS.acomptePct) => {
    const PROXY_EVENT_URL = '/api/create-event';

    // 1. Logique d'acompte inspirée de l'Étape 4
    const isFullPayment = acomptePct === 1;
    const buttonText = isFullPayment ? t('step4.payment.btn_full', lang) : t('step4.payment.btn_deposit', lang);
    const introText = isFullPayment ? t('axonaut.email.intro_full', lang) : t('axonaut.email.intro_deposit', lang);

    // 2. Récupérer le template brut et injecter TOUTES les variables
    let emailHtml = t('axonaut.email.body', lang, {
        link: publicLink,
        year: new Date().getFullYear(),
        button_text: buttonText,
        intro_text: introText
    });

    const eventBody = {
        company_id: companyId,
        employee_email: formFillerEmail,
        date: toRfc3339(new Date()),
        nature: 2, // 2 correspond généralement à l'envoi d'un email dans Axonaut
        title: t('axonaut.email.subject', lang),
        content: emailHtml, // Contient maintenant le HTML structuré
        is_done: false,
        attachments: { quotations_ids: [quotationId] },
    };

    console.log("SERVICE: Création Événement Axonaut (Email structuré)...");

    try {
        const response = await fetch(PROXY_EVENT_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(eventBody),
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Erreur création événement Axonaut");

        console.log(`✅ SERVICE: Événement créé avec succès. ID: ${data.id}`);
        return data;

    } catch (error) {
        console.error("SERVICE: Erreur création événement", error);
    }
}

export const send_n8n_Webhook = async (payload) => {
    console.log("SERVICE: Envoi Webhook via Proxy...", payload);
    try {
        await fetch(N8N_PROXY_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });
        console.log("✅ Webhook envoyé au proxy");
    } catch (error) {
        console.error('Erreur Proxy n8n', error);
    }
};

export const getAxonautCompanyDetails = async (companyId) => {
    console.log(`SERVICE: Recherche Partenaire ID ${companyId}...`);

    try {
        const companyRes = await fetch(`/api/get-company?id=${companyId}`);
        const companyData = await companyRes.json();

        // CORRECTION : On ne "throw" plus d'erreur, on retourne un statut found: false
        if (!companyRes.ok) {
            return { found: false, error: companyData.error || "Société introuvable" };
        }

        const addressesRes = await fetch(`/api/get-addresses?companyId=${companyId}`);
        const addressesData = await addressesRes.json();
        const rawAddresses = addressesRes.ok && Array.isArray(addressesData) ? addressesData : [];

        console.log("🔍 DEBUG - ADRESSES BRUTES RECUES DE L'API :", JSON.stringify(rawAddresses, null, 2));

        const formatAddr = (street, zip, city) => {
            if (!street && !city) return "";
            return `${street || ''}, ${zip || ''} ${city || ''}`.trim().replace(/^, /, '').replace(/, $/, '');
        };

        const mainAddressFull = formatAddr(companyData.address_street, companyData.address_zip_code, companyData.address_city);
        let billingAddresses = [];
        let deliveryAddresses = [];

        rawAddresses.forEach(addr => {
            const formatted = formatAddr(addr.address_street, addr.address_zip_code, addr.address_city);
            if (!formatted) return;

            const addrObj = {
                id: addr.id,
                label: addr.name || (addr.is_for_delivery ? "Lieu" : "Adresse"),
                address: formatted,
                zip: addr.address_zip_code,
                city: addr.address_city
            };

            if (addr.is_for_delivery === true) {
                if (!deliveryAddresses.some(a => a.address === formatted)) {
                    deliveryAddresses.push(addrObj);
                }
            }

            if (addr.is_for_invoice === true || addr.is_for_quotation === true) {
                if (!billingAddresses.some(a => a.address === formatted)) {
                    billingAddresses.push(addrObj);
                }
            }
        });

        if (billingAddresses.length === 0) {
            billingAddresses.push({
                label: "Adresse de facturation",
                address: mainAddressFull || "Adresse non renseignée"
            });
        }
        if (deliveryAddresses.length === 0) {
            deliveryAddresses.push({
                label: "Adresse de livraison",
                address: mainAddressFull || "Adresse non renseignée"
            });
        }

        const contacts = companyData.employees?.map(emp => {
            const parts = [emp.firstname, emp.lastname].filter(p => p && p !== 'null' && p.trim() !== '');
            const cleanName = parts.length > 0 ? parts.join(' ') : 'Sans nom';

            let rawPhone = emp.cellphone_number || emp.phone_number || '';
            let cleanPhoneDigits = rawPhone.replace(/\D/g, '');

            return {
                fullName: cleanName,
                email: emp.email || '',
                phone: cleanPhoneDigits
            };
        }) || [];

        if (contacts.length === 0) contacts.push({ fullName: '', email: '', phone: '' });

        return {
            found: true,
            companyId: companyData.id,
            name: companyData.name,
            isB2C: companyData.isB2C,
            billingAddresses: billingAddresses,
            deliveryAddresses: deliveryAddresses,
            contacts: contacts,
            defaultBillingAddress: billingAddresses[0].address,
            defaultDeliveryAddress: deliveryAddresses[0].address
        };

    } catch (error) {
        console.error("SERVICE: Erreur récupération partenaire", error);
        // CORRECTION : Même en cas de crash réseau, on ne throw pas pour ne pas casser l'UI
        return { found: false, error: error.message };
    }
};

export const createAxonautAddress = async (companyId, addressData, type = 'delivery') => {
    console.log(`SERVICE: Création adresse ${type} pour société ${companyId}...`);

    const payload = {
        company_id: parseInt(companyId),
        name: addressData.name || (type === 'delivery' ? "Lieu Événement" : "Facturation"),
        contact_name: addressData.contactName || "",
        address_street: addressData.street || "",
        address_zip_code: addressData.zip || "",
        address_city: addressData.city || "",
        address_country: addressData.country || "France",
        is_for_invoice: type === 'billing',
        is_for_quotation: type === 'billing',
        is_for_delivery: type === 'delivery'
    };

    const res = await fetch('/api/create-address', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Erreur création adresse");
    return data;
};

/**
 * 🆕 Met à jour un contact (Employé) existant.
 */
export const updateAxonautEmployee = async (employeeId, companyId, formData) => {
    console.log(`SERVICE: Mise à jour employé ${employeeId} pour société ${companyId}...`);

    const [firstName, ...lastNameParts] = formData.fullName.split(' ').filter(Boolean);
    const lastName = lastNameParts.join(' ') || '';

    const payload = {
        company_id: parseInt(companyId),
        firstname: firstName,
        lastname: lastName,
        email: formData.email,
        cellphone_number: formData.phone,
        // job: "Contact Photobooth (Mis à jour)"
    };

    try {
        // IMPORTANT : Vérifie que ton backend proxy gère bien cette route avec l'ID en paramètre
        const res = await fetch(`/api/update-employee?id=${employeeId}`, {
            method: 'POST', // Souvent POST ou PATCH selon ton proxy
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Erreur mise à jour contact");

        console.log(`✅ SERVICE: Employé mis à jour. ID: ${data.id}`);
        return data;

    } catch (error) {
        console.error("SERVICE: Erreur mise à jour employé", error);
        throw error;
    }
};

/**
 * 🆕 INTELLIGENCE : Crée OU Met à jour un contact (Employé)
 * Vérifie d'abord si l'email existe dans la société.
 */
export const createAxonautEmployee = async (companyId, formData) => {
    console.log(`SERVICE: Vérification existence employé pour société ${companyId}...`);

    try {
        // 1. On récupère la liste actuelle des employés de la société
        const companyRes = await fetch(`/api/get-company?id=${companyId}`);
        let existingEmployeeId = null;

        if (companyRes.ok) {
            const companyData = await companyRes.json();
            const employees = companyData.employees || [];

            // Recherche par email (insensible à la casse)
            const found = employees.find(e =>
                e.email && e.email.toLowerCase() === formData.email.toLowerCase()
            );

            if (found) {
                console.log(`🔍 Contact trouvé (Email: ${found.email}, ID: ${found.id}). On met à jour.`);
                existingEmployeeId = found.id;
            }
        }

        // 2. Décision : Update ou Create
        if (existingEmployeeId) {
            return await updateAxonautEmployee(existingEmployeeId, companyId, formData);
        } else {
            console.log("🔍 Contact inconnu. Création...");

            // Logique de création standard
            const [firstName, ...lastNameParts] = formData.fullName.split(' ').filter(Boolean);
            const lastName = lastNameParts.join(' ') || (firstName || '');

            const payload = {
                company_id: parseInt(companyId),
                firstname: firstName,
                lastname: lastName,
                email: formData.email,
                cellphone_number: formData.phone,
                // job: "Contact Photobooth"
            };

            const res = await fetch('/api/create-employee', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Erreur création contact");

            console.log(`✅ SERVICE: Employé créé avec succès. ID: ${data.id}`);
            return data;
        }

    } catch (error) {
        console.error("SERVICE: Erreur process employé (Check/Create)", error);
        // Fallback : on tente quand même la création si le check échoue pour ne pas bloquer
    }
};

/**
 * Appelle le backend pour récupérer l'URL de paiement Stripe depuis la page Axonaut
 */
export const getStripePaymentUrl = async (axonautPublicUrl) => {
    // ATTENTION : Cette route doit exister sur ton serveur (backend)
    // C'est elle qui fait le "curl" / "grep" que nous avons testé
    const PROXY_URL = '/api/get-payment-link';

    try {
        const response = await fetch(PROXY_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ url: axonautPublicUrl }),
        });

        const data = await response.json();

        if (data.stripeUrl) {
            return { success: true, url: data.stripeUrl };
        } else {
            return { success: false, error: "Lien de paiement introuvable" };
        }
    } catch (error) {
        console.error("Erreur récupération lien Stripe:", error);
        return { success: false, error: error.message };
    }
};

export const checkPaymentStatus = async (axonautPublicUrl) => {
    try {
        const response = await fetch('/api/check-payment-status', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ url: axonautPublicUrl }),
        });
        const data = await response.json();
        return data; // Retourne { success: true, paid: true/false }
    } catch (error) {
        console.error("Erreur polling paiement:", error);
        return { success: false, error: error.message };
    }
};