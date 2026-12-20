import React, { useState } from 'react';
import { SUPPORTED_LANGS } from '../../locales';
import { LangFlag } from '../ui/LangFlag';

import { Calendar, MapPin, Clock, Info, Mail, Phone, ChevronDown, Building2 } from 'lucide-react';
import { InputField } from '../ui/InputField';
import { AddressAutocomplete } from '../ui/AddressAutocomplete';
import { dateSurDevis } from '../../constants';

export const Step1Event = ({ formData, setFormData, lang, setLang, t, site, zone }) => {
    const [dateError, setDateError] = useState('');
    const todayStr = new Date().toISOString().split('T')[0];

    const getDaysDiff = (selectedDate) => {
        if (!selectedDate) return null;
        const start = new Date(todayStr);
        const end = new Date(selectedDate);
        return Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    };

    const daysDiff = getDaysDiff(formData.eventDate);
    const isToday = formData.eventDate === todayStr;
    const isLastMinute = daysDiff > 0 && daysDiff <= 3;
    const surDevis = formData.isCalculatorMode ? null : dateSurDevis(formData.eventDate);

    const handleAddressSelect = (addr) => {
        setFormData(prev => ({
            ...prev,
            deliveryAddressId: null,
            deliveryFullAddress: addr.fullAddress,
            deliveryLat: addr.lat,
            deliveryLng: addr.lng,
            deliveryStreet: addr.street,
            deliveryZipCode: addr.postal,
            deliveryCity: addr.city,
            deliveryCountryCode: addr.countryCode,
            saveNewDeliveryAddress: true
        }));
    };

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleDateChange = (e) => {
        const selectedDate = e.target.value;
        handleChange('eventDate', selectedDate);
        if (selectedDate && selectedDate < todayStr) {
            setDateError(t('step1.error.past_date'));
        } else {
            setDateError('');
        }
    };

    const eventTypes = [
        { id: 'entreprise', label: t('step1.type.corporate') },
        { id: 'mariage', label: t('step1.type.wedding') },
        { id: 'anniversaire', label: t('step1.type.birthday') },
        { id: 'privee', label: t('step1.type.private') },
        { id: 'autre', label: t('step1.type.other') }
    ];

    return (
        <div className='space-y-8 animate-in fade-in duration-500'>

            {/* --- HEADER ÉTAPE 1 : TITRE PRINCIPAL & DRAPEAUX --- */}
            <div className="mb-8 text-center">

                {/* Titre principal bien visible avec grosse horloge */}
                <h2 className="flex items-center justify-center gap-3 text-2xl md:text-3xl font-black text-gray-900 mb-6 leading-tight">
                    <Clock className="w-8 h-8 text-[#BE2A55] flex-shrink-0" />
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-[#BE2A55]">
                        {t('step1.main_title')}
                    </span>
                </h2>

                {/* Argument : sans limite d'heures */}
                <div className="flex justify-center -mt-3 mb-5">
                    <span className="inline-flex items-center gap-2 bg-pink-50 border border-[#BE2A55]/30 text-[#BE2A55] text-xs md:text-sm font-black uppercase tracking-wide px-4 py-2 rounded-full">
                        <Clock className="w-4 h-4" /> {t('promo.no_time_limit.badge')}
                    </span>
                </div>

                {/* Sélecteur de langue centré juste en dessous */}
                <div className="flex justify-center gap-3">
                    {SUPPORTED_LANGS.map((code) => (
                        <button
                            key={code}
                            onClick={() => setLang(code)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full border-2 transition-all hover:scale-105 active:scale-95 shadow-sm ${lang === code
                                ? 'border-[#BE2A55] bg-pink-50'
                                : 'border-gray-200 bg-white text-gray-500 hover:border-[#BE2A55]/50'
                                }`}
                        >
                            <LangFlag code={code} className="h-4 w-6" />
                            <span className="text-sm font-black">{code.toUpperCase()}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* 1. TYPE D'ÉVÉNEMENT */}
            <div className='space-y-3'>
                <label className='block text-sm font-bold text-gray-700'>
                    {t('step1.title')} <span className="text-red-500">*</span>
                </label>
                <div className="relative group">
                    <select
                        value={formData.eventType}
                        onChange={(e) => handleChange('eventType', e.target.value)}
                        className="w-full appearance-none bg-white border-2 border-gray-200 hover:border-gray-400 text-gray-900 font-bold py-4 px-5 rounded-2xl transition-all cursor-pointer focus:ring-4 focus:ring-blue-100 outline-none"
                    >
                        <option value="" disabled>{t('step1.type.placeholder')}</option>
                        {eventTypes.map(type => (
                            <option key={type.id} value={type.id}>{type.label}</option>
                        ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-gray-500">
                        <ChevronDown className="w-5 h-5" />
                    </div>
                </div>
            </div>

            {/* 2. CASE SOCIÉTÉ */}
            <div className='bg-blue-50 p-5 rounded-2xl border border-blue-200 shadow-sm'>
                <div className='flex items-center space-x-3'>
                    <input
                        type='checkbox'
                        id='isPro'
                        checked={formData.isPro}
                        onChange={e => handleChange('isPro', e.target.checked)}
                        className='w-6 h-6 text-blue-600 rounded-lg cursor-pointer border-gray-300'
                    />
                    <label htmlFor='isPro' className='flex items-center gap-2 text-sm font-bold text-blue-900 cursor-pointer select-none'>
                        <Building2 className="w-5 h-5" /> {t('step1.isPro')}
                    </label>
                </div>
                {site.showEInvoiceNotice && (
                    <p className='mt-2 pl-9 text-xs text-blue-800/70 font-medium'>
                        <strong className='text-blue-900'>{t('step1.isPro.notice_title')}</strong> {t('step1.isPro.notice')}
                    </p>
                )}
            </div>

            <div className='bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-6'>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                    <div>
                        <InputField
                            label={t('step1.date.label')}
                            type='date'
                            value={formData.eventDate}
                            onChange={handleDateChange}
                            required
                            min={todayStr}
                        />
                        {dateError && <p className="text-red-500 text-xs font-bold mt-1 animate-pulse italic">⚠️ {dateError}</p>}
                        {!dateError && surDevis && <p className="text-red-500 text-xs font-bold mt-1 italic">⚠️ {t('step1.error.sur_devis', { date: surDevis.split('-').reverse().join('/') })}</p>}
                    </div>
                    <InputField
                        label={t('step1.duration.label')}
                        type='number'
                        value={formData.eventDuration}
                        onChange={e => handleChange('eventDuration', Math.max(1, parseInt(e.target.value) || 1))}
                        required
                    />
                </div>

                <div className='space-y-4'>
                    {/* 3. NOM DU LIEU */}
                    <InputField
                        label={`${t('step1.venue.label')}`}
                        placeholder={t('step1.venue.placeholder')}
                        value={formData.newDeliveryAddressName}
                        onChange={e => handleChange('newDeliveryAddressName', e.target.value)}
                        required
                    />
                    <AddressAutocomplete
                        loadingPlaceholder={t('address.loading_maps')}
                        label={t('step1.address.label')}
                        placeholder={t('step1.address.placeholder')}
                        required
                        defaultValue={formData.deliveryFullAddress}
                        onAddressSelect={handleAddressSelect}
                        countries={zone.addressCountries}
                        language={lang}
                    />
                    {formData.deliveryFullAddress && !formData.deliveryLat && (
                        <p className='text-red-500 text-xs font-bold text-center bg-red-50 p-2 rounded-lg'>
                            ⚠️ {t('step1.error.select_address')}
                        </p>
                    )}

                    {/* Adresse trop loin pour livrer : retrait au dépôt */}
                    {formData.deliveryLat && zone.status === 'pickup_only' && (
                        <div className='p-4 bg-amber-50 border-2 border-amber-200 rounded-2xl text-amber-900 text-sm flex gap-3'>
                            <MapPin className='w-5 h-5 shrink-0 mt-0.5' />
                            <div>
                                <p className='font-black'>{t('zone.pickup_only.title')}</p>
                                <p>{t('zone.pickup_only.text', { km: Math.round(zone.distanceKm), place: site.pickup?.place })}</p>
                            </div>
                        </div>
                    )}

                    {/* Trop loin pour livrer et pas de retrait possible dans ce pays : tunnel bloqué */}
                    {formData.deliveryLat && zone.status === 'out_of_area' && (
                        <div className='p-5 bg-gray-100 border-2 border-gray-200 rounded-2xl text-gray-800 text-sm flex gap-3'>
                            <MapPin className='w-5 h-5 shrink-0 mt-0.5 text-gray-500' />
                            <div>
                                <p className='font-black'>{t('zone.out_of_area.title')}</p>
                                <p>{t('zone.out_of_area.text', { km: site.delivery.maxKm })}</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* ALERTES DATE */}
            {isToday && (
                <div className='animate-in fade-in slide-in-from-top-2 p-6 bg-red-50 border-2 border-red-200 rounded-2xl'>
                    <div className='flex items-start space-x-3 text-red-900'>
                        <Clock className='w-6 h-6 mt-1' />
                        <div>
                            <h3 className='font-bold text-lg'>{t('step1.today.title')}</h3>
                            <p className='mb-4'>{t('step1.today.subtitle')}</p>
                            <div className='flex flex-col sm:flex-row gap-4'>
                                {site.contact.phone && (
                                    <a href={site.contact.phoneHref} className='flex items-center justify-center px-4 py-2 bg-white border border-red-300 rounded-lg font-bold'>
                                        <Phone className='w-4 h-4 mr-2' /> {site.contact.phone}
                                    </a>
                                )}
                                {site.contact.email && (
                                    <a href={`mailto:${site.contact.email}`} className='flex items-center justify-center px-4 py-2 bg-white border border-red-300 rounded-lg font-bold'>
                                        <Mail className='w-4 h-4 mr-2' /> {site.contact.email}
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {isLastMinute && (
                <div className='p-6 bg-[#F3E8FF] border-2 border-purple-200 rounded-2xl flex items-start space-x-3 text-purple-900'>
                    <Info className='w-6 h-6 mt-1 text-purple-600' />
                    <div>
                        <h3 className='font-bold text-lg'>{t('step1.lastminute.title')}</h3>
                        <p className='text-sm leading-relaxed'>{t('step1.lastminute.desc')}</p>
                    </div>
                </div>
            )}
        </div>
    );
};