// src/locales.js
import { pl } from './locales.pl.js';

export const locales = {

    // --- TITRES DE LA PAGE ---
    "form.title.default": { fr: "Devis Express Photobooth", en: "Express Photobooth Quote" },
    "form.title.partner": { fr: "Devis Partenaires", en: "Partner Quote" },
    "form.title.calc": { fr: "Bonjour Héloïse et Cédric !", en: "Hello Héloïse and Cédric!" },
    "form.title.calc_named": { fr: "Bonjour {name} !", en: "Hello {name}!" },
    "form.calc.sales_note": { fr: "Les devis seront créés au nom de {name} ({email})", en: "Quotes will be created under {name} ({email})" },

    // --- NAVIGATION BARRE ---
    "nav.step1": { fr: "Événement", en: "Event" },
    "nav.step2": { fr: "Configuration", en: "Config" }, // "Config" est souvent mieux que "Configuration" en anglais pour la place
    "nav.step3": { fr: "Contact", en: "Contact" },

    // --- COMMUN ---
    "common.loading": { fr: "Chargement...", en: "Loading..." },
    "common.free": { fr: "Sans frais de livraison", en: "Without charge" },
    "common.included": { fr: "Offert", en: "Free" },
    "common.between": { fr: "Entre", en: "Between" },
    "common.and": { fr: "et", en: "and" },
    "step2.logistics.delivery_variable": {
        fr: "Variable selon localisation",
        en: "Varies by location"
    },

    // --- STEP 0: NUMERO CLIENT ---
    "step0.login.client_number": {
        fr: "Entrez le numéro de votre client",
        en: "Enter your client number"
    },
    "step0.login.partner_number": {
        fr: "Entrez le numéro de votre partenaire",
        en: "Enter your partner number"
    },
    "step0.placeholder.client_id": {
        fr: "Numéro client",
        en: "Client ID"
    },

    // --- STEP 1: ÉVÉNEMENT ---
    "step1.main_title": {
        fr: "Votre photobooth en 3 min chrono",
        en: "Your photobooth in 3 min chrono"
    },
    "step1.title": { fr: "Quel type d'événement organisez-vous ?", en: "What type of event are you organizing?" },
    "step1.type.placeholder": { fr: "Sélectionnez le type d'événement...", en: "Select event type..." },
    "step1.type.corporate": { fr: "Evénement d'entreprise", en: "Corporate Event" },
    "step1.type.wedding": { fr: "Mariage", en: "Wedding" },
    "step1.type.birthday": { fr: "Anniversaire", en: "Birthday" },
    "step1.type.private": { fr: "Evénement privée", en: "Private event" },
    "step1.type.other": { fr: "Autre", en: "Other" },
    "step1.isPro": { fr: "Je suis une société (prix HT et accès aux options pro)", en: "I am a company (excl. VAT prices & pro options)" },
    "step1.isPro.notice_title": { fr: "Important pour la facturation électronique :", en: "Important for e-invoicing:" },
    "step1.isPro.notice": { fr: "un devis établi à titre particulier ne pourra pas donner lieu à une facture au nom d'une entreprise.", en: "a quote issued to a private individual cannot be invoiced to a company." },
    "step1.date.label": { fr: "Date de l'événement", en: "Event Date" },
    "step1.duration.label": { fr: "Durée (jours)", en: "Duration (days)" },
    "step1.venue.label": { fr: "Nom du lieu (Hôtel, Restaurant, Particulier...)", en: "Venue Name (Hotel, Restaurant, Private...)" },
    "step1.address.label": { fr: "Adresse complète du lieu", en: "Full delivery address" },
    "step1.address.placeholder": { fr: "Entrez une adresse...", en: "Enter an address..." },
    "step1.venue.placeholder": { fr: "Ex: Pavillon Royal", en: "Ex: The Ritz" },
    // --- STEP 1 ERREURS ---
    "step1.error.past_date": { fr: "La date ne peut pas être dans le passé", en: "Date cannot be in the past" },
    "step1.error.sur_devis": { fr: "Le {date} n'est pas disponible via la réservation automatique : contactez-nous pour un devis sur mesure.", en: "{date} is not available for automatic booking: please contact us for a tailored quote." },
    "step1.error.select_address": { fr: "Veuillez sélectionner une adresse dans la liste suggérée", en: "Please select an address from the suggested list" },
    "step1.today.title": { fr: "C'est pour aujourd'hui ?", en: "Is it for today?" },
    "step1.today.subtitle": { fr: "Pour une réservation le jour-même, contactez-nous directement par téléphone pour vérifier la disponibilité immédiate.", en: "For same-day bookings, please contact us directly by phone to check immediate availability." },
    "step1.today.calc_title": { fr: "Réservation le jour-même", en: "Same-day booking" },
    "step1.today.calc_subtitle": { fr: "⚠️ Assurez-vous d'avoir validé la disponibilité d'un livreur avant de confirmer la commande.", en: "⚠️ Make sure you have confirmed a driver's availability before confirming the order." },
    "step1.lastminute.title": { fr: "Réservation de dernière minute", en: "Last-minute booking" },
    "step1.lastminute.desc": { fr: "Votre événement approche à grands pas ! Nous ferons notre maximum pour garantir la disponibilité du matériel choisi.", en: "Your event is fast approaching! We will do our best to ensure the availability of the chosen equipment." },

    // --- STEP 2: CONFIG ---
    "step2.model.selection": { fr: "Modèle sélectionné", en: "Selected model" },
    "step2.modify": { fr: "Modifier", en: "Change" },
    "step2.budget.est": { fr: "Estimation budgétaire", en: "Budget estimate" },
    "step2.delivery.incl": { fr: "(Livraison incluse)", en: "(Delivery included)" },
    "step2.degressive": { fr: "Dégressif dès la 2ème journée", en: "Discounted from the 2nd day" },
    "step2.dynamic_pricing": { fr: "Tarification dynamique selon la période", en: "Dynamic pricing depending on the period" },

    // Header Step 2 (Version Longue restaurée)
    "step2.header.title": { fr: "Choisir {brand}", en: "Choose {brand}" },
    "step2.header.desc": {
        fr: "C'est choisir une technologie exclusive, un rendu sans égal. Conçues en France, chacune de nos bornes intègre optique haut de gamme et une imprimante professionnelle. Notre innovation ? Un système propriétaire d'éclairage LED intelligent qui ne s'active que pendant la prise de vue. Résultat : des photos studio parfaites en préservant votre ambiance. La qualité avant tout.",
        en: "It's choosing exclusive technology and unparalleled results. Designed in France, each of our booths integrates high-end optics and a professional printer. Our innovation? A proprietary intelligent LED lighting system that only activates during the shot. Result: perfect studio photos while preserving your ambiance. Quality above all."
    },

    "step2.collection.essential": { fr: "Collection CineBooth !", en: "CineBooth Collection!" },
    "step2.collection.prestige": { fr: "Collection Prestige", en: "Prestige Collection" },
    "step2.collection.immersive": { fr: "Expérience Immersive", en: "Immersive Experience" },
    "step2.collection.sales": { fr: "Réservé aux commerciaux", en: "Sales team only" },
    "step2.badge.300prints": { fr: "300 impressions", en: "300 prints" },
    "step2.model.300.name": { fr: "Pack 300 Tirages", en: "300 Prints Pack" },
    "step2.model.300.tagline": { fr: "Jusqu'à 3 prints / photo offerts", en: "Up to 3 prints / photo included" },
    "step2.model.300.desc": {
        fr: "Même tarif que l'Illimité. 300 tirages inclus, et jusqu'à 3 exemplaires de chaque photo sans supplément.",
        en: "Same price as the Unlimited. 300 prints included, and up to 3 copies of each photo at no extra cost."
    },
    "step2.logistics.distance_notice": { fr: "Tarif ajusté selon l'adresse de votre événement", en: "Rate adjusted based on your event location" },
    "step2.logistics.prestige_km": {
        fr: "Votre lieu de réception étant éloigné de Paris, un ajustement logistique de {price} s'applique.",
        en: "As your venue is far from Paris, a logistics adjustment of {price} applies."
    },
    "step2.logistics.pro_badge_km": { fr: "Livraison de base incluse", en: "Base delivery included" },
    // Badges & Modèles (Descriptions Longues restaurées)
    "step2.badge.pro": { fr: "Pro", en: "Pro" },
    "step2.badge.digital": { fr: "100% digital", en: "100% digital" },
    "step2.badge.150prints": { fr: "150 impressions", en: "150 prints" },
    "step2.badge.unlimited": { fr: "Illimitées", en: "Unlimited" },
    "step2.badge.immersion": { fr: "Immersion", en: "Immersion" },

    "step2.model.digital.name": { fr: "Pack Digital", en: "Digital Pack" },
    "step2.model.digital.tagline": { fr: "L'essentiel 100% Digital", en: "100% Digital Essentials" },
    "step2.model.digital.desc": {
        fr: "Partage illimité par email et SMS. La technologie Ultra HD pour un souvenir moderne, sans tirage papier. La borne idéale pour communiquer sur les réseaux sociaux.",
        en: "Unlimited sharing via email and SMS. Ultra HD technology for a modern souvenir, without any paper prints. Ideal for communicating on social networks."
    },

    "step2.model.150.name": { fr: "Pack 150 Tirages", en: "150 Prints Pack" },
    "step2.model.150.tagline": { fr: "Le choix des particuliers", en: "The private choice" },
    "step2.model.150.desc": {
        fr: "Le pack idéal pour les évènements de moins de 60 personnes. 150 tirages inclus pour que chaque invité reparte avec 2 ou 3 photos !",
        en: "The ideal pack for events with fewer than 60 people. 150 prints included so that each guest leaves with 2 or 3 photos!"
    },
    "step2.model.illimite.tagline": { fr: "Imprimez sans compter", en: "Unlimited printing" },
    "step2.model.signature.tagline": { fr: "L'élégance haut de gamme", en: "High-end elegance" },
    "step2.model.360.tagline": { fr: "Des souvenirs à 360 degrés", en: "360-degree memories" },

    "step2.model.starbooth.name": { fr: "Pack Illimité", en: "Unlimited Pack" },
    "step2.model.starbooth.badge": { fr: "Pro", en: "Pro" },
    "step2.model.starbooth.desc": {
        fr: "La performance professionnelle, miniaturisée ! Cette borne est dotée d'un capteur Sony 4K f/1.2, d'un flash LED adaptatif et d'une imprimante thermique poids lourd pour des impressions éclair en illimité.",
        en: "Professional performance, miniaturized! This booth features a Sony 4K f/1.2 sensor, adaptive LED flash, and a heavyweight thermal printer for lightning-fast unlimited prints."
    },

    "step2.model.signature.name": { fr: "Signature", en: "Signature" },
    "step2.model.signature.badge": { fr: "Salon, gala & mariage", en: "Fair, Gala & Wedding" },
    "step2.model.signature.desc": {
        fr: "L'élégance absolue pour vos événements les plus prestigieux. La présence magnétique de cette borne au design luxueux crée l'effervescence et sublime votre lieu de réception. Offrez à vos invités l'expérience d'un véritable studio photo professionnel.",
        en: "Absolute elegance for your most prestigious events. The magnetic presence of this luxuriously designed booth creates excitement and enhances your venue. Offer your guests the experience of a true professional photo studio."
    },

    "step2.model.360.name": { fr: "Vidéobooth 360°", en: "360° Videobooth" },
    "step2.model.360.desc": {
        fr: "Plongez vos invités au cœur de l'action avec des vidéos 360° spectaculaires. L'expérience inclut 3h d'animation par notre équipe et une personnalisation totale de l'ambiance (musiques, effets visuels et template sur-mesure). Le clou du spectacle !",
        en: "Immerse your guests in the action with spectacular 360° videos. The experience includes 3 hours of on-site assistance and total customization of the vibe (music, visual effects, and custom template). The highlight of the show!"
    },
    "step2.model.360.setup_anim_incl": { fr: "Livraison et 3h d'animation inclus", en: "Delivery and 3h assistance included" },

    // Logistique & Options
    "step2.logistics.title": { fr: "Logistique & Mise en service", en: "Logistics & Setup" },
    "step2.logistics.pro_setup": { fr: "Livraison & Installation par technicien", en: "Delivery & Installation by technician" },
    "step2.logistics.pro_badge": { fr: "Inclus dans votre pack prestige", en: "Included in your prestige pack" },
    "step2.logistics.pickup": { fr: "Retrait au dépôt à {place}", en: "Pick-up in {place}" },
    "step2.logistics.delivery": { fr: "Borne livrée & mise en service", en: "Photobooth delivered & set up" },

    "step2.option.template.name": { fr: "Cadre Photo", en: "Photo Frame" },
    "step2.option.template.desc": {
        fr: "Personnalisez le contour de vos photos (logo, date, design...) via notre outil en ligne, importez votre propre fichier ou choisissez parmi notre bibliothèque de modèles.",
        en: "Customize your photo frames (logo, date, design...) via our online tool, import your own file, or choose from our template library."
    },
    "step2.option.template.activate": { fr: "Activer la personnalisation", en: "Activate customization" },
    "step2.option.included_label": { fr: "Option offerte", en: "Gift option" },

    "step2.option.ia.name": { fr: "Fond IA", en: "AI Background" },
    "step2.option.ia.desc": { fr: "L’arrière-plan est détecté par intelligence artificielle et remplacé automatiquement par le décor réaliste de votre choix !", en: "The background is detected by artificial intelligence and automatically replaced by the realistic decor of your choice!" },
    "step2.option.ia.activate": { fr: "Activer le fond magique", en: "Activate magic background" },

    "step2.option.prints.name": { fr: "Impressions par photo", en: "Prints per photo" },
    "step2.option.prints.desc": { fr: "Par défaut, la borne imprime 1 exemplaire par prise de vue. Augmentez le nombre de \"prints\" pour que chaque invité sur la photo reparte avec son souvenir.", en: "By default, the booth prints 1 copy per shot. Increase the number of \"prints\" so that each guest in the photo leaves with their souvenir." },
    "step2.option.prints.1print": { fr: "1 print / photo (Inclus)", en: "1 print / photo (Included)" },
    "step2.option.prints.nprints": { fr: "{n} prints (+{p} {s} / jour)", en: "{n} prints (+{p} {s} / day)" },
    "step2.option.prints.nprints_incl": { fr: "{n} prints / photo (Inclus)", en: "{n} prints / photo (Included)" },

    "step2.option.anim.label": { fr: "Animation sur place", en: "On-site hostess" },
    "step2.option.anim.none": { fr: "Sans animateur (Borne autonome)", en: "No assistant (Self-service)" },
    "step2.option.anim.360_3h": { fr: "3h d'animation (Inclus)", en: "3h assistance (Included)" },
    "step2.option.anim.nh": { fr: "{h}h (+{p} {s})", en: "{h}h (+{p} {s})" },

    "step2.option.speaker.name": { fr: "Enceinte & Musique", en: "Speaker & Music" },
    "step2.option.speaker.desc": { fr: "Une ambiance musicale pour ambiancer vos invités et booster le fun !", en: "A musical atmosphere to hype up your guests and boost the fun!" },

    "step2.option.rgpd.name": { fr: "Pack Marketing & Data", en: "Marketing & Data Pack" },
    "step2.option.rgpd.desc": { fr: "Transformez vos invités en contacts qualifiés. Collecte d'emails certifiée RGPD pour vos campagnes et export CSV.", en: "Turn your guests into qualified leads. GDPR certified email collection for your campaigns and CSV export." },

    "step2.error.360_multiday": { fr: "Le Videobooth 360° n'est pas disponible pour les locations de plusieurs jours.", en: "The 360 Videobooth is not available for multi-day rentals." },
    "step2.error.anim_multiday": { fr: "Animation non disponible en multi-jours", en: "Assistance not available for multiple days" },

    // --- NAVIGATION ---
    "nav.prev": { fr: "Précédent", en: "Previous" },
    "nav.next": { fr: "Suivant", en: "Next" },
    "nav.generate": { fr: "Générer le devis", en: "Generate Quote" },
    "nav.receiving": { fr: "Calculer mon prix", en: "Calculate my price" },
    "nav.calculating": { fr: "Calcul du prix...", en: "Calculating price..." },
    "nav.submitting": { fr: "Génération...", en: "Generating..." },

    // --- STEP 2 CONFIG (COMPLÉMENTS) ---
    "step2.check.availability": { fr: "Vérification de la disponibilité...", en: "Checking availability..." },
    "step2.check.analysis": { fr: "Analyse pour le {date}...", en: "Analysis for {date}..." },
    "step2.model.price.from": { fr: "Entre", en: "Between" },
    "step2.model.price.to": { fr: "et", en: "and" },
    "price.detail.base": { fr: "Prestation: {name}", en: "Service: {name}" },
    "price.detail.template": { fr: "Outil Template Professionnel", en: "Professional Template Tool" },
    "price.detail.delivery": { fr: "Livraison, installation et reprise", en: "Delivery, setup and collection" },
    "price.detail.km_extra": { fr: "Supplément Kilométrique ({km} km)", en: "Mileage Surcharge ({km} km)" },
    "price.detail.pickup": { fr: "Retrait ({place})", en: "Pick-up ({place})" },
    "price.detail.prints": { fr: "{qty}x supplément d'impression", en: "{qty}x printing supplement" },
    "price.detail.prints_included": { fr: "{n} impressions par photo", en: "{n} prints per photo" },
    "price.detail.ai_bg": { fr: "Fond IA (personnalisé)", en: "AI Background (custom)" },
    "price.detail.rgpd": { fr: "Conformité RGPD", en: "GDPR Compliance" },
    "price.detail.speaker": { fr: "Enceinte & Musique d'ambiance", en: "Speaker & Ambient Music" },
    // À ajouter dans src/locales.js sous la section "axonaut.desc" ou "axonaut.opt"
    "axonaut.opt.digital_props": {
        fr: "[Offert] Stickers et filtres à l'écran",
        en: "[Free] On-screen stickers and filters"
    },
    // Sous "axonaut.desc"
    "axonaut.desc.digital_props": {
        fr: "Vos invités décorent leurs photos avec des stickers et des filtres, directement sur l'écran de la borne.",
        en: "Your guests decorate their photos with stickers and filters, right on the booth's screen."
    },
    // Suite du paragraphe, pour les événements en France : le thème du mois de l'événement.
    "axonaut.desc.stickers_theme": {
        fr: "Le thème des stickers change chaque mois : en {mois}, ce sera <strong>« {theme} »</strong>.",
        en: "The sticker theme changes every month: in {mois}, it will be <strong>“{theme}”</strong>."
    },
    // Mêmes thèmes que les packs posés sur les bornes (event_generator/stickers/_saisons-README.md)
    "stickers.theme.1": { fr: "Galette des rois et Nouvel An", en: "Epiphany and New Year" },
    "stickers.theme.2": { fr: "Saint-Valentin et sports d'hiver", en: "Valentine's Day and winter sports" },
    "stickers.theme.3": { fr: "Carnaval et Mardi gras", en: "Carnival and Mardi Gras" },
    "stickers.theme.4": { fr: "Pâques et printemps", en: "Easter and spring" },
    "stickers.theme.5": { fr: "Garden-party et romance", en: "Garden party and romance" },
    "stickers.theme.6": { fr: "Fête de la musique", en: "Music festival" },
    "stickers.theme.7": { fr: "Fête nationale du 14 juillet", en: "Bastille Day" },
    "stickers.theme.8": { fr: "Tropical et pool party", en: "Tropical pool party" },
    "stickers.theme.9": { fr: "La rentrée", en: "Back to school" },
    "stickers.theme.10": { fr: "Halloween", en: "Halloween" },
    "stickers.theme.11": { fr: "Ambiance d'automne", en: "Autumn vibes" },
    "stickers.theme.12": { fr: "Noël", en: "Christmas" },
    "stickers.theme.mariage": { fr: "Mariage", en: "Wedding" },
    "stickers.theme.anniversaire": { fr: "Anniversaire", en: "Birthday" },
    "stickers.theme.evjf": { fr: "EVJF", en: "Hen party" },
    "stickers.theme.babyshower": { fr: "Baby shower", en: "Baby shower" },
    "stickers.theme.diplomes": { fr: "Remise de diplômes", en: "Graduation" },
    "stickers.theme.gatsby": { fr: "Années folles (Gatsby)", en: "Roaring Twenties (Gatsby)" },
    "stickers.theme.disco": { fr: "Disco et années 80", en: "Disco and the 80s" },
    "stickers.theme.casino": { fr: "Casino et Las Vegas", en: "Casino and Las Vegas" },
    "stickers.theme.futuriste": { fr: "Futuriste", en: "Futuristic" },
    "step2.stickers.months": { fr: "Thèmes de l'année", en: "Themes of the year" },
    "step2.stickers.themes": { fr: "Thèmes", en: "Themes" },
    "step2.stickers.your_month": { fr: "Mois de votre événement", en: "Your event's month" },
    "stickers.theme.aviation": { fr: "Aviation et voyage", en: "Aviation and travel" },
    "axonaut.desc.stickers_chosen": {
        fr: "Pack de stickers choisi : <strong>« {theme} »</strong>.",
        en: "Chosen sticker pack: <strong>“{theme}”</strong>."
    },
    "step2.stickers.title": { fr: "Choisissez vos stickers", en: "Choose your stickers" },
    "step2.stickers.desc": {
        fr: "Vos invités décorent leurs photos avec ces stickers, directement sur l'écran de la borne. Offert.",
        en: "Your guests decorate their photos with these stickers, right on the booth's screen. Free."
    },
    "step2.stickers.season": { fr: "Thème du mois", en: "Theme of the month" },
    "step2.stickers.theme": { fr: "Thème", en: "Theme" },
    "step2.stickers.count": { fr: "{n} stickers", en: "{n} stickers" },
    "step2.stickers.selected": { fr: "Votre sélection : {theme}", en: "Your pick: {theme}" },
    "price.detail.stickers": { fr: "Stickers à l'écran : {theme}", en: "On-screen stickers: {theme}" },
    // Sous "price.detail"
    "price.detail.digital_props": {
        fr: "Accessoires numériques (Props)",
        en: "Digital Props"
    },
    // --- STEP 3: CONTACT ---
    "step3.name": { fr: "Prénom & Nom", en: "First & Last Name" },
    "step3.email": { fr: "Adresse email", en: "Email Address" },
    "step3.phone": { fr: "Téléphone", en: "Phone Number" },
    "step3.callback.title": { fr: "Besoin d'aide ?", en: "Need help?" },
    "step3.callback.subtitle": { fr: "J'aimerais être rappelé demain par un conseiller", en: "I'd like a consultant to call me back tomorrow" },
    "step3.billing.title": { fr: "Détails de facturation", en: "Billing Details" },
    "step3.company.name": { fr: "Nom de la société", en: "Company Name" },
    "step3.same.addr": { fr: "L'adresse de facturation est identique au lieu de l'événement", en: "Billing address is the same as the event location" },
    "step3.contact.title": { fr: "Vos Coordonnées", en: "Your Contact Details" },
    "step3.rgpd.notice": {
        fr: "Vos données sont traitées uniquement pour la gestion de votre devis. Conformément au RGPD, vous disposez d'un droit d'accès et de rectification.",
        en: "Your data is processed solely for quote management. In accordance with GDPR, you have the right to access and correct your data."
    },
    // --- NOUVEAUX CHAMPS FACTURATION ---
    "step3.billing.label": { fr: "Adresse de facturation", en: "Billing Address" },
    "step3.billing.btn_same": { fr: "Identique au lieu", en: "Same as venue" },
    "step3.billing.btn_other": { fr: "Une autre adresse", en: "Different address" },
    "step3.billing.sub_other": { fr: "Domicile, Siège social...", en: "Home, Headquarters..." },

    "step3.billing.addr_name": { fr: "Nom de l'adresse", en: "Address Label" },
    "step3.billing.addr_name_ph": { fr: "Ex: Siège Social, Bureau, Domicile...", en: "Ex: HQ, Office, Home..." },

    "step3.billing.search": { fr: "Rechercher l'adresse", en: "Search address" },
    "step3.billing.undefined": { fr: "Adresse non définie", en: "Address not defined" },
    "step3.placeholder.name": { fr: "Jean DUPONT", en: "John DOE" },
    "step3.placeholder.company": { fr: "Ma Super Entreprise SAS", en: "My Great Company Ltd" },
    "step3.placeholder.email": { fr: "jean@exemple.com", en: "john@example.com" },
    "step3.placeholder.phone": { fr: "06 12 34 56 78", en: "+44 7911 123456" },

    "step3.company.siren": { fr: "N° SIREN", en: "Company registration no." },
    "step3.placeholder.siren": { fr: "9 chiffres — ex. 732 829 320", en: "9 digits — e.g. 732 829 320" },
    "step3.siren.hint": { fr: "Obligatoire pour la facturation électronique.", en: "Required for electronic invoicing." },
    "step3.siren.hint_foreign": { fr: "Optionnel pour une société hors de France.", en: "Optional for companies outside France." },
    "step3.siren.error.required": { fr: "Le n° SIREN est obligatoire pour facturer une société française.", en: "The SIREN number is required to invoice a French company." },
    "step3.siren.error.length": { fr: "Le SIREN comporte exactement 9 chiffres.", en: "A SIREN number is exactly 9 digits." },
    "step3.siren.error.siret": { fr: "Vous avez saisi un SIRET (14 chiffres). Ne conservez que les 9 premiers : c'est le SIREN.", en: "You entered a SIRET (14 digits). Keep only the first 9 — that's the SIREN." },
    "step3.siren.error.checksum": { fr: "Ce n° SIREN est invalide, vérifiez votre saisie.", en: "This SIREN number is invalid, please check your entry." },

    // --- STEP 4: ECRAN FINAL ---
    "success.title": { fr: "Merci !", en: "Thank you!" },
    "success.subtitle": { fr: "Votre devis a été généré avec succès. Vous pouvez le consulter et régler l'acompte en ligne dès maintenant.", en: "Your quote has been successfully generated. You can view it and pay the deposit online now." },
    "success.view_quote": { fr: "Voir mon devis", en: "View my quote" },
    "success.send_email": { fr: "M'envoyer le devis par email", en: "Send me the quote by email" },
    "success.email_sent": { fr: "Email envoyé !", en: "Email sent!" },
    "success.new_quote": { fr: "Créer un autre devis", en: "Create another quote" },
    // Ajoutez ces clés (par exemple dans une nouvelle section "step4")
    "step4.notice.full_payment": {
        fr: "Votre événement ayant lieu dans 10 jours ou moins, le règlement intégral de la commande est requis pour valider la réservation.",
        en: "Since your event is taking place in 10 days or less, full payment is required to confirm the booking."
    },
    "step4.checking_payment": {
        fr: "Vérification du paiement...",
        en: "Scanning for payment..."
    },
    "step4.title": { fr: "Récapitulatif et Validation", en: "Summary & Validation" },
    "step4.client_details": { fr: "Vos coordonnées", en: "Your Details" },
    "step4.label.contact": { fr: "Contact", en: "Contact" },
    "step4.label.company": { fr: "Société", en: "Company" },
    "step4.label.venue": { fr: "Lieu de l'événement", en: "Event Venue" },
    "step4.label.date": { fr: "Date", en: "Date" },
    "step4.order_title": { fr: "Votre commande", en: "Your Order" },
    "step4.total_ttc": { fr: "Total TTC", en: "Total (incl. VAT)" },
    "step4.balance_notice": { fr: "Le solde sera dû 10 jours avant l'événement", en: "Remaining balance due 10 days before the event" },
    "step4.edit": { fr: "Modifier", en: "Edit" },
    "step4.address_not_specified": { fr: "Adresse non spécifiée.", en: "Address not specified." },
    "step4.payment.full_click": { fr: "Cliquez ici pour régler la totalité", en: "Click here to pay in full" },
    "step4.payment.deposit_click": { fr: "Cliquez ici pour régler l'acompte", en: "Click here to pay the deposit" },
    "step4.payment.full_title": { fr: "Règlement de la commande (100%)", en: "Order Payment (100%)" },
    "step4.payment.deposit_title": { fr: "Acompte à régler ({pct}%)", en: "Deposit to pay ({pct}%)" },
    "step4.payment.btn_full": { fr: "Régler la commande", en: "Pay the order" },
    "step4.payment.btn_deposit": { fr: "Payer l'acompte", en: "Pay the deposit" },
    // Mention CGV sous les boutons de paiement : {cgv} devient le lien
    "step4.cgv.deposit": { fr: "En réglant l'acompte, vous acceptez le devis et nos {cgv}.", en: "By paying the deposit, you accept the quote and our {cgv}." },
    "step4.cgv.full": { fr: "En réglant la commande, vous acceptez le devis et nos {cgv}.", en: "By paying the order, you accept the quote and our {cgv}." },
    "step4.cgv.partner": { fr: "En validant la commande, vous acceptez le devis et nos {cgv}.", en: "By confirming the order, you accept the quote and our {cgv}." },
    "step4.cgv.link": { fr: "conditions générales de vente", en: "terms and conditions (in French)" },
    "step4.cgv.withdrawal": {
        fr: "Prestation de loisirs à date déterminée, sans droit de rétractation (art. L. 221-28, 12° du Code de la consommation).",
        en: "Leisure service on a set date, with no right of withdrawal (French Consumer Code, art. L. 221-28, 12°)."
    },
    "step4.error.payment_link": { fr: "Erreur lors de la récupération du lien de paiement.", en: "Error retrieving the payment link." },
    "step4.with_discount": { fr: "Avec remise", en: "With discount" },
    "step4.total_discount": { fr: "Économie totale", en: "Total savings" },
    "form.error.payment_redirect": { fr: "Erreur de redirection vers le paiement.", en: "Payment redirection error." },
    "form.success.email_sent": { fr: "Email envoyé avec succès !", en: "Email successfully sent!" },
    "form.error.email_send": { fr: "Erreur lors de l'envoi.", en: "Error during sending." },

    "success.main_title": { fr: "C'est dans la boîte !", en: "Done and dusted!" },
    "success.confirmation": { fr: "Merci ! Votre acompte a bien été reçu. Votre borne est officiellement réservée.", en: "Thank you! Your deposit has been received. Your booth is officially booked." },
    "success.close_notice": { fr: "✨ Tout est en ordre, vous pouvez fermer cette fenêtre.", en: "✨ Everything is set, you can close this window." },

    "loading.quote_generation.title": {
        fr: "Génération de votre devis...",
        en: "Generating your quote..."
    },
    "loading.quote_generation.subtitle": {
        fr: "Ajustement des tarifs et de la logistique en cours...",
        en: "Adjusting pricing and logistics..."
    },

    // --- DEVIS / QUOTATION ---
    // --- LABELS COMMUNS ---
    "axonaut.label.date": { fr: "Date", en: "Date" },
    "axonaut.label.duration": { fr: "Durée", en: "Duration" },
    "axonaut.label.location": { fr: "Lieu", en: "Location" },
    "axonaut.label.day": { fr: "jour", en: "day" },
    "axonaut.label.days": { fr: "jours", en: "days" },

    // --- DESCRIPTIONS PRODUITS ---
    "axonaut.desc.cine_base": {
        fr: "Mise à disposition de notre borne photo avec capteur haute performance et flash intelligent",
        en: "Provision of our photobooth with high-performance sensor and smart flash"
    },
    "axonaut.desc.num_only": {
        fr: "Prestation 100 % numérique (aucun tirage papier)",
        en: "100% digital service (no paper prints)"
    },
    "axonaut.desc.prints_1copy": {
        fr: "en 1 exemplaire",
        en: "1 copy per shot"
    },
    "axonaut.desc.prints_150": {
        fr: "150 impressions instantanées sur papier photo Premium Digital brillant 10×15 cm",
        en: "150 instant prints on Premium Digital glossy 10×15 cm photo paper"
    },
    "axonaut.desc.prints_300": {
        fr: "300 impressions instantanées sur papier photo Premium Digital brillant 10×15 cm",
        en: "300 instant prints on Premium Digital glossy 10×15 cm photo paper"
    },
    "axonaut.desc.prints_ncopies_incl": {
        fr: "en {n} exemplaires par prise de vue, sans supplément",
        en: "{n} copies per shot, at no extra cost"
    },
    "axonaut.desc.star_base": {
        fr: "Mise à disposition de notre borne photo <strong>CineBooth Illimité</strong> avec capteur haute performance 4K et flash intelligent",
        en: "Provision of our <strong>CineBooth Illimité</strong> photobooth with high-performance 4K sensor and intelligent flash"
    },
    "axonaut.desc.unlimited": {
        fr: "Tirages instantanés et illimités sur papier photo Premium Digital brillant 10×15 cm",
        en: "Unlimited instant prints on Premium Digital glossy 10×15 cm photo paper"
    },
    "axonaut.desc.sig_base": {
        fr: "Mise à disposition de notre borne photo haut de gamme <strong>Signature</strong> avec Reflex haute performance, flash intelligent et habillage premium",
        en: "Provision of our premium <strong>Signature</strong> photobooth with high-performance DSLR, intelligent flash and premium finish"
    },
    "axonaut.desc.sig_multi": {
        fr: "Option <strong>{extra} tirage(s) additionnel(s)</strong> : imprimez jusqu'à {total} photos pour chaque prise de vue !",
        en: "Option <strong>{extra} additional print(s)</strong>: print up to {total} photos for each shot!"
    },
    "axonaut.desc.360_base": {
        fr: "Mise à disposition de notre <strong>Videobooth 360</strong> avec plateau rotatif de 120 cm (jusqu'à 5 personnes)",
        en: "Provision of our <strong>360 Videobooth</strong> with 120 cm rotating platform (up to 5 people)"
    },
    "axonaut.desc.360_details": {
        fr: "Vidéos instantanées en illimité : vitesse normale, rapide et slowmotion",
        en: "Unlimited instant videos: normal, fast and slow-motion speeds"
    },
    "axonaut.desc.360_opt": {
        fr: "Personnalisation offerte : ajout d'un logo ou d'une musique",
        en: "Free customization: addition of a logo or music"
    },
    "axonaut.desc.360_anim": {
        fr: "3h d'animation incluses",
        en: "3 hours of on-site assistance included"
    },
    "axonaut.desc.mail_5g": {
        fr: "Envoi instantané des photos par e-mail (connexion 5G permanente)",
        en: "Instant photo delivery via email (permanent 5G connection)"
    },
    "axonaut.desc.download": {
        fr: "Téléchargement des clichés numériques après l'événement",
        en: "Digital photo download after the event"
    },
    "axonaut.desc.self_setup": {
        fr: "Installation par vos soins, ultra-simple en 2 min chrono",
        en: "Self-installation, ultra-simple in 2 minutes flat"
    },
    "axonaut.desc.support": {
        fr: "Assistance digitale et support technique",
        en: "Digital assistance and technical support"
    },

    // --- LOGISTIQUE ---
    "axonaut.log.title": { fr: "Logistique & Livraison", en: "Logistics & Delivery" },
    "axonaut.log.pickup": { fr: "À venir récupérer au 2 rue Victor Carmignac, 94110 Arcueil", en: "To be picked up at 2 rue Victor Carmignac, 94110 Arcueil" },
    "axonaut.log.sig_setup": { fr: "Livraison, installation et reprise par un technicien certifié", en: "Delivery, installation and pickup by a certified technician" },
    "axonaut.log.360_setup": { fr: "Livraison, installation et reprise", en: "Delivery, installation and pickup" },
    "axonaut.log.std_setup": { fr: "Livraison, installation et reprise par nos livreurs partenaires", en: "Delivery, installation and pickup by our delivery partners" },
    "axonaut.log.km": { fr: "Supplément kilométrique : {km} km depuis Paris centre", en: "Kilometric supplement: {km} km from central Paris" },
    "axonaut.log.hard": { fr: "Livraison difficile : accès complexe, étage sans ascenseur, ou contraintes logistiques particulières", en: "Difficult delivery: complex access, floor without elevator, or specific logistical constraints" },

    // --- OPTIONS ---
    "axonaut.opt.template": { fr: "[Option] Personnalisation du template", en: "[Option] Template customization" },
    "axonaut.opt.template_free": { fr: "(OFFERT)", en: "(FREE)" },
    "axonaut.opt.template_desc1": { fr: "Créez votre visuel entourant la photo, 100 % à votre image, en totale autonomie", en: "Create your photo frame layout, 100% to your brand, in total autonomy" },
    "axonaut.opt.template_desc2": { fr: "Interface en ligne simple et intuitive, inspirée de Canva", en: "Simple and intuitive online interface, inspired by Canva" },
    "axonaut.opt.template_desc3": { fr: "Personnalisation complète : cadres, logo, textes, couleurs, etc...", en: "Complete customization: frames, logo, text, colors, etc." },
    "axonaut.opt.template_warn": { fr: "Sans personnalisation de votre part <strong>la veille au soir</strong> de l'événement, un élégant template avec encadré blanc -sans écrit ni logo- sera utilisé par défaut", en: "Without customization by <strong>the night before</strong> the event, an elegant white frame template -without text or logo- will be used by default" },
    "axonaut.opt.anim": { fr: "[Option] {h} heures d'animation sur place", en: "[Option] {h} hours of on-site assistance" },
    "axonaut.opt.ia": { fr: "[Option] Fond IA Personnalisé", en: "[Option] Custom AI Background" },
    "axonaut.opt.ia_desc": { fr: "Création de fonds sur mesure générés par Intelligence Artificielle", en: "Creation of bespoke backgrounds generated by Artificial Intelligence" },
    "axonaut.opt.rgpd": { fr: "[Option] Pack Conformité & Collecte Data", en: "[Option] Compliance & Data Collection Pack" },
    "axonaut.opt.rgpd_desc": { fr: "Mise en place de l'écran de consentement (Opt-in) et export sécurisé des données", en: "Setup of the consent screen (Opt-in) and secure data export" },
    "axonaut.opt.speaker": { fr: "[Option] Enceinte Bluetooth & Musique", en: "[Option] Bluetooth Speaker & Music" },
    "axonaut.opt.print_sup": { fr: "[Option] Supplément Impression Multiple", en: "[Option] Multiple Printing Supplement" },

    // --- EMAIL ---
    "axonaut.email.subject": {
        fr: "[Photobooth Paris] Votre commande vous attend 📸",
        en: "[Photobooth Paris] Your order is waiting for you 📸"
    },

    "axonaut.email.intro_deposit": {
        fr: "Nous avons bien reçu votre demande de location. Pour vous assurer de la disponibilité du matériel, réglez votre acompte sans plus tarder, directement en ligne via le lien sécurisé ci-dessous, et réglez le solde ultérieurement, 10 jours avant votre événement.",
        en: "We have received your rental request. To ensure equipment availability, please pay your deposit without delay, directly online via the secure link below. The remaining balance will be due 10 days before your event."
    },
    "axonaut.email.intro_full": {
        fr: "Nous avons bien reçu votre demande de location. Votre événement ayant lieu très prochainement, le <strong>règlement intégral de la commande</strong> est requis sans plus tarder via le lien sécurisé ci-dessous, pour vous assurer de la disponibilité du matériel.",
        en: "We have received your rental request. Since your event is taking place very soon, <strong>full payment</strong> is required without delay via the secure link below, to ensure equipment availability."
    },
    "axonaut.email.body": {
        fr: `
        <div style="margin: 0; padding: 0; background-color: #f4f4f4; font-family: Arial, sans-serif;">
        <table cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color: #f4f4f4; padding: 20px 0;">
            <tr>
            <td align="center">
                <table cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width: 600px; background-color: #ffffff; border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden;">
                <tr>
                    <td style="background-color: #eaeaea; padding: 20px; text-align: center;">
                    <img src="https://www.photobooth-paris.fr/wp-content/uploads/2019/07/logo.png" alt="Photobooth Paris" style="max-width: 150px; height: auto;">
                    </td>
                </tr>
                <tr>
                    <td style="padding: 30px 20px; font-size: 16px; line-height: 1.6; color: #333333;">
                    <h2 style="color: #ff0066; font-size: 22px; margin: 0 0 20px 0; text-align: center; font-weight: bold;">Confirmez votre réservation !</h2>
                    <p>Bonjour,</p>
                    <p>{intro_text}</p>
                    
                    <div style="background-color: #f9f9f9; padding: 20px; border-radius: 12px; margin: 25px 0;">
                        <p style="margin-top: 0; font-weight: bold; color: #ff0066;">Une fois votre règlement effectué :</p>
                        <ul style="margin-bottom: 0; padding-left: 20px;">
                        <li style="margin-bottom: 10px;"><strong>Réservation confirmée :</strong> Votre événement est définitivement programmé dans notre planning.</li>
                        <li style="margin-bottom: 10px;"><strong>Personnalisation simplifiée :</strong> Vous recevez immédiatement votre lien pour designer le cadre entourant votre photo, via notre outil en ligne.</li>
                        <li style="margin-bottom: 0;"><strong>Logistique adaptée :</strong> Validez vos créneaux de livraison (dépose et reprise) en fonction de vos disponibilités, en quelques clics.</li>
                        </ul>
                    </div>

                    <p style="text-align:center;">
                        <a href="{link}" style="display: inline-block; padding: 16px 30px; background-color: #ff0066; color: #ffffff !important; text-decoration: none; font-weight: bold; border-radius: 50px; font-size: 18px; box-shadow: 0 4px 15px rgba(255, 0, 102, 0.3);">{button_text}</a>
                    </p>
                    
                    <p style="font-size: 13px; color: #666; text-align: center; margin-top: 15px;">⚠️ <em>Disponibilité garantie uniquement après réception du paiement.</em></p>

                    <p style="text-align: center; font-size: 15px; color: #333; margin-top: 30px;">
                        Une question ? Besoin d'une information supplémentaire ?<br>Contactez-nous au <strong>01 42 86 54 24</strong> ou répondez directement à cet e-mail.
                    </p>
                    
                    <hr style="border: 0; border-top: 1px solid #eee; margin: 30px 0;">
                    
                    <p style="text-align: center; font-weight: bold; margin-bottom: 10px;">Le photobooth préféré des pros et des particuliers :</p>
                    <p style="text-align: center; font-size: 14px; color: #555;">
                        <strong>Mama Shelter • Crédit Agricole • Orange • L'Oréal</strong><br>
                        <strong>Mariages • Anniversaires • Bar Mitzvah • EVJF</strong><br>
                        ✨ Rejoignez les 36 800 sourires capturés en 2025 !
                    </p>
                    </td>
                </tr>
                <tr>
                    <td style="background-color: #f8f8f8; padding: 20px; text-align: center; font-size: 11px; color: #999; border-top: 1px solid #e0e0e0;">
                    &copy; {year} Photobooth Paris — Tous droits réservés.<br>
                    <a href="https://www.photobooth-paris.fr" style="color: #ff0066; text-decoration: none;">www.photobooth-paris.fr</a>
                    </td>
                </tr>
                </table>
            </td>
            </tr>
        </table>
        </div>`,
        en: `
        <div style="margin: 0; padding: 0; background-color: #f4f4f4; font-family: Arial, sans-serif;">
        <table cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color: #f4f4f4; padding: 20px 0;">
            <tr>
            <td align="center">
                <table cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width: 600px; background-color: #ffffff; border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden;">
                <tr>
                    <td style="background-color: #eaeaea; padding: 20px; text-align: center;">
                    <img src="https://www.photobooth-paris.fr/wp-content/uploads/2019/07/logo.png" alt="Photobooth Paris" style="max-width: 150px; height: auto;">
                    </td>
                </tr>
                <tr>
                    <td style="padding: 30px 20px; font-size: 16px; line-height: 1.6; color: #333333;">
                    <h2 style="color: #ff0066; font-size: 22px; margin: 0 0 20px 0; text-align: center; font-weight: bold;">Confirm your booking!</h2>
                    <p>Hello,</p>
                    <p>{intro_text}</p>
                    
                    <div style="background-color: #f9f9f9; padding: 20px; border-radius: 12px; margin: 25px 0;">
                        <p style="margin-top: 0; font-weight: bold; color: #ff0066;">Once your payment is confirmed:</p>
                        <ul style="margin-bottom: 0; padding-left: 20px;">
                        <li style="margin-bottom: 10px;"><strong>Booking confirmed:</strong> Your event is officially scheduled in our calendar.</li>
                        <li style="margin-bottom: 10px;"><strong>Easy customization:</strong> You will immediately receive a link to design your photo frame via our online tool.</li>
                        <li style="margin-bottom: 0;"><strong>Tailored logistics:</strong> Confirm your delivery and pickup slots based on your availability in just a few clicks.</li>
                        </ul>
                    </div>

                    <p style="text-align:center;">
                        <a href="{link}" style="display: inline-block; padding: 16px 30px; background-color: #ff0066; color: #ffffff !important; text-decoration: none; font-weight: bold; border-radius: 50px; font-size: 18px; box-shadow: 0 4px 15px rgba(255, 0, 102, 0.3);">{button_text}</a>
                    </p>
                    
                    <p style="font-size: 13px; color: #666; text-align: center; margin-top: 15px;">⚠️ <em>Availability guaranteed only upon receipt of the payment.</em></p>

                    <p style="text-align: center; font-size: 15px; color: #333; margin-top: 30px;">
                        Any questions? Need more information?<br>Contact us at <strong>+33 1 42 86 54 24</strong> or simply reply to this email.
                    </p>
                    
                    <hr style="border: 0; border-top: 1px solid #eee; margin: 30px 0;">
                    
                    <p style="text-align: center; font-weight: bold; margin-bottom: 10px;">The preferred photobooth for pros and individuals:</p>
                    <p style="text-align: center; font-size: 14px; color: #555;">
                        <strong>Mama Shelter • Crédit Agricole • Orange • L'Oréal</strong><br>
                        <strong>Weddings • Birthdays • Bar Mitzvah • Bachelorette parties</strong><br>
                        ✨ Join the 36,800 smiles captured in 2025!
                    </p>
                    </td>
                </tr>
                <tr>
                    <td style="background-color: #f8f8f8; padding: 20px; text-align: center; font-size: 11px; color: #999; border-top: 1px solid #e0e0e0;">
                    &copy; {year} Photobooth Paris — All rights reserved.<br>
                    <a href="https://www.photobooth-paris.fr" style="color: #ff0066; text-decoration: none;">www.photobooth-paris.fr</a>
                    </td>
                </tr>
                </table>
            </td>
            </tr>
        </table>
        </div>`
    },

    // --- SUCCESS SCREEN (NEXT STEPS) ---
    "success.step1.title": {
        fr: "Validez votre réservation",
        en: "Confirm your booking"
    },
    "success.step1.desc": {
        fr: "Réglez l'acompte de 10% maintenant pour garantir la disponibilité de votre borne.",
        en: "Pay a 10% deposit now to guarantee availability."
    },
    "success.step1.button": {
        fr: "Payer l'acompte (Stripe)",
        en: "Pay deposit (Stripe)"
    },
    "success.step2.title": {
        fr: "Foire aux questions",
        en: "Usual questions?"
    },
    "success.step2.item1.title": { fr: "Installation Flexible", en: "Flexible Setup" },
    "success.step2.item1.text": {
        fr: "Installation flexible : dépose la veille et reprise le lendemain possible pour plus de sérénité.",
        en: "Flexible delivery: early drop-off and late pickup available for total peace of mind."
    },

    "success.step2.item2.title": { fr: "Studio Créatif", en: "Creative Studio" },
    "success.step2.item2.text": {
        fr: "Une fois votre réservation validée, vous recevrez l'accès pour créer votre cadre photo personnalisé à votre image.",
        en: "Once your booking is confirmed, you will receive access to create your custom photo frame."
    },

    "success.step2.item3.title": { fr: "Paiement Flexible", en: "Flexible Payment" },
    "success.step2.item3.text": {
        fr: "Profitez de votre préparation l'esprit libre. Le solde final est à régler seulement 10 jours avant l'événement.",
        en: "Enjoy your prep with peace of mind. The final balance is only due 10 days before the event."
    },
    "success.footer.disclaimer": {
        fr: "⚠️ Disponibilité garantie uniquement après règlement de l'acompte.",
        en: "⚠️ Availability guaranteed only upon receipt of the deposit."
    },

    // --- TEXTES ANCIENNEMENT CODÉS EN DUR ---
    "step4.days_suffix": { fr: "jours", en: "days" },
    "step4.popup_blocked": { fr: "Votre navigateur a bloqué la page de paiement. Veuillez autoriser les pop-ups pour ce site.", en: "Your browser blocked the payment page. Please allow pop-ups for this site." },
    "step4.redirecting_payment": { fr: "Redirection vers le paiement sécurisé en cours...", en: "Redirecting to secure payment..." },
    "address.loading_maps": { fr: "Connexion à Google Maps en cours...", en: "Connecting to Google Maps..." },
    "step0.error.not_found": { fr: "Numéro client introuvable", en: "Client number not found" },
    "axonaut.quote.service_prefix": { fr: "Prestation", en: "Service" },
    "step2.price_per_day": { fr: "Tarif par jour", en: "Price per day" },
    "price.suffix.TTC": { fr: "TTC", en: "TTC" },
    "price.suffix.HT": { fr: "HT", en: "HT" },

    // --- SITES HORS PARIS (config src/sites/*) ---
    "step2.logistics.included_radius": { fr: "Livraison et installation incluses jusqu'à {km} km", en: "Delivery and setup included up to {km} km" },
    "step3.company.nip": { fr: "N° NIP", en: "NIP (tax ID)" },
    "step3.placeholder.nip": { fr: "10 chiffres — ex. 123-456-32-18", en: "10 digits — e.g. 123-456-32-18" },
    "step3.nip.hint": { fr: "Optionnel, pour la facture.", en: "Optional, for the invoice." },
    "loading.lead.title": { fr: "Envoi de votre demande...", en: "Sending your request..." },
    "loading.lead.subtitle": { fr: "Calcul de votre prix en cours...", en: "Calculating your price..." },
    "lead.sent.title": { fr: "Demande envoyée !", en: "Request sent!" },
    "lead.sent.text": { fr: "Nous vérifions la disponibilité de la borne et vous recontactons sous 24 h pour confirmer votre réservation.", en: "We are checking availability and will get back to you within 24 hours to confirm your booking." },
    "lead.next.title": { fr: "Et ensuite ?", en: "What's next?" },
    "lead.next.item1.title": { fr: "Confirmation", en: "Confirmation" },
    "lead.next.item1.text": { fr: "Un conseiller vous contacte pour confirmer la date, le lieu et les horaires de livraison.", en: "An advisor contacts you to confirm the date, venue and delivery times." },
    "lead.next.item2.title": { fr: "Votre cadre photo", en: "Your photo frame" },
    "lead.next.item2.text": { fr: "Après confirmation, vous recevez l'accès à l'outil pour créer votre cadre photo personnalisé.", en: "Once confirmed, you get access to the tool to design your custom photo frame." },
    "lead.next.item3.title": { fr: "Le jour J", en: "On the day" },
    "lead.next.item3.text": { fr: "Nous livrons et installons la borne, vos invités s'amusent toute la soirée, puis nous la reprenons à l'heure que vous avez choisie.", en: "We deliver and set up the booth, your guests have fun all evening, then we collect it at the time you chose." },

    // --- ZONE : adresse trop loin d'un dépôt (src/zones) ---
    "zone.pickup_only.title": { fr: "Nous ne livrons pas à cette adresse", en: "We don't deliver to this address" },
    "zone.pickup_only.text": { fr: "Votre événement est à {km} km de notre dépôt. Vous pouvez venir chercher la borne et la rapporter à {place}.", en: "Your event is {km} km from our depot. You can pick up and return the booth in {place}." },
    "zone.out_of_area.title": { fr: "Nous n'intervenons pas encore dans votre région", en: "We don't operate in your area yet" },
    "zone.out_of_area.text": { fr: "Nous livrons jusqu'à {km} km autour de nos dépôts.", en: "We deliver up to {km} km around our depots." },

    // --- ARGUMENT : SANS LIMITE D'HEURES (bornes photo, pas le Videobooth 360) ---
    "promo.no_time_limit.badge": { fr: "Sans limite d'heures · dépose et reprise à votre choix", en: "No time limit · drop-off and pickup when you choose" },
    "promo.no_time_limit.title": { fr: "Sans limite d'heures", en: "No time limit" },
    "promo.no_time_limit.text": { fr: "Nos bornes photo ne se louent pas à l'heure : elles restent toute la soirée. Vous choisissez l'heure de dépose et de reprise, le soir même ou le lendemain.", en: "Our photo booths aren't rented by the hour: they stay all evening. You choose when we drop off and pick up, the same evening or the next day." },
    "step2.logistics.flexible_times": { fr: "Dépose et reprise à l'heure de votre choix, sans limite d'heures", en: "Drop-off and pickup at the time you choose, no time limit" },
    "price.detail.no_time_limit": { fr: "Durée : toute la soirée, sans limite d'heures", en: "Duration: all evening, no time limit" },
    "lead.contact": { fr: "Une question ? {contact}", en: "Any question? {contact}" },
    // --- FICHE TECHNIQUE DES BORNES (petit i sur les cartes modele) ---
    "step2.specs.more": { fr: "Plus de détails", en: "More details" },
    "step2.specs.choose": { fr: "Choisir ce modèle", en: "Choose this model" },
    "step2.specs.close": { fr: "Fermer", en: "Close" },
    "step2.specs.aria": { fr: "Voir la fiche technique", en: "View the spec sheet" },
    "step2.specs.title": { fr: "Fiche technique", en: "Spec sheet" },
    "step2.specs.numerique": {
        fr: "Capteur Sony STARVIS 2, objectif f/1.2\nFlash LED intelligent, technologie propriétaire\nSans impression : galerie en ligne et collecte d’e-mails conforme RGPD\nÉcran 18,5 pouces, bois et aluminium, 50×40×27 cm\nInstallation en 1 minute, retrait possible à Arcueil (94)",
        en: "Sony STARVIS 2 sensor, f/1.2 lens\nSmart LED flash, proprietary technology\nNo printing: online gallery and GDPR-compliant email capture\n18.5-inch screen, wood and aluminium, 50×40×27 cm\nSet up in 1 minute, pickup available in Arcueil (94)"
    },
    "step2.specs.150": {
        fr: "Capteur Sony STARVIS 2, objectif f/1.2\nImprimante DNP QW410 : une photo toutes les 19 secondes\n150 tirages inclus, galerie en ligne illimitée\nÉcran 18,5 pouces, bois et aluminium, 50×40×27 cm, 12 à 30 kg\nInstallation en 1 minute, retrait possible à Arcueil (94)",
        en: "Sony STARVIS 2 sensor, f/1.2 lens\nDNP QW410 printer: one photo every 19 seconds\n150 prints included, unlimited online gallery\n18.5-inch screen, wood and aluminium, 50×40×27 cm, 12 to 30 kg\nSet up in 1 minute, pickup available in Arcueil (94)"
    },
    "step2.specs.illimite": {
        fr: "Capteur Sony STARVIS 2, objectif f/1.2\nImprimante DNP DS620, papier Premium Digital : une photo en 9 secondes\nTirages illimités, pas de file d’attente\nÉcran 18,5 pouces, bois et aluminium, 50×40×33 cm\nInstallation en 1 minute, retrait possible à Arcueil (94)",
        en: "Sony STARVIS 2 sensor, f/1.2 lens\nDNP DS620 printer, Premium Digital paper: one photo in 9 seconds\nUnlimited prints, no queue\n18.5-inch screen, wood and aluminium, 50×40×33 cm\nSet up in 1 minute, pickup available in Arcueil (94)"
    },
    "step2.specs.Signature": {
        fr: "Capteur Nikon haut de gamme, qualité studio\nImprimante DNP DS620 : une photo en 9 secondes, tirages illimités\nHêtre massif et structure aluminium, écran 21 pouces\n60×60×140 cm et 60 kg : livraison et installation par un technicien\nFabriquée en France, en région parisienne",
        en: "High-end Nikon sensor, studio quality\nDNP DS620 printer: one photo in 9 seconds, unlimited prints\nSolid beech and aluminium frame, 21-inch screen\n60×60×140 cm and 60 kg: delivered and installed by a technician\nMade in France, in the Paris region"
    },
    "step2.specs.360": {
        fr: "Plateforme rotative et captation vidéo\n3 heures d’animation incluses, animateur présent\nLivraison et installation par un technicien\nPartage immédiat des vidéos, galerie en ligne",
        en: "Rotating platform and video capture\n3 hours of hosting included, host on site\nDelivered and installed by a technician\nInstant video sharing, online gallery"
    },
};

// --- POLONAIS : fusionné depuis src/locales.pl.js ---
Object.entries(pl).forEach(([key, text]) => {
    if (locales[key]) locales[key].pl = text;
});

// Langues proposées dans le tunnel (ordre des boutons)
export const SUPPORTED_LANGS = ['fr', 'en', 'pl'];

// Locale Intl pour les dates et les montants
export const INTL_LOCALE = { fr: 'fr-FR', en: 'en-GB', pl: 'pl-PL' };