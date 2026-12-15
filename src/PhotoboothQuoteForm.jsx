import React, { useEffect, useState } from 'react';
import { ChevronRight, ChevronLeft, Loader2, Check } from 'lucide-react';
import { useQuoteLogic } from './hooks/useQuoteLogic';
import { customColor, SALES_REPS } from './constants';

// Import des Steps
import { Step0Auth } from './components/steps/Step0Auth';
import { CalcGate, useCalcSession } from './components/CalcGate';
import { Step1AxonautDetails } from './components/steps/Step1AxonautDetails';
import { Step1Event } from './components/steps/Step1Event';
import { Step2Config } from './components/steps/Step2Config';
import { Step3Contact } from './components/steps/Step3Contact';
import { Step4Recap } from './components/steps/Step4Recap';
import { Step5Payment as Step5Success } from './components/steps/Step5Success';
import { Step5SalesTeam } from './components/steps/Step5SalesTeam';

// Fonction utilitaire pour l'alerte UI
const showMessage = (message) => {
    const alertElement = document.getElementById('custom-alert');
    if (alertElement) {
        alertElement.textContent = message;
        alertElement.style.display = 'block';
        setTimeout(() => {
            alertElement.style.display = 'none';
        }, 5000);
    }
};

export default function PhotoboothQuoteForm() {
    // État visuel pour le "loading screen" entre les étapes
    const [isProcessingStep, setIsProcessingStep] = useState(false);
    const [processingType, setProcessingType] = useState('stock');
    const [isClient, setIsClient] = useState(false);

    const {
        formData, setFormData, currentStep, setCurrentStep, calculatePrice,
        handleNext, handlePrev, isStepValid, isSubmitting, isPartnerClient, lang, setLang, t,
        triggerWebhook, handleSubmit, resetForm, site, zone
    } = useQuoteLogic();

    // À placer à l'intérieur de votre composant PhotoboothQuoteForm
    useEffect(() => {
        if (typeof window === 'undefined') return;

        // Flag interne pour bloquer l'envoi auto
        let isManualResizing = false;

        const sendHeight = () => {
            // SI ON REDIMENSIONNE MANUELLEMENT, ON BLOQUE L'OBSERVER
            if (isManualResizing) return;

            document.body.style.height = 'auto';
            const height = document.documentElement.scrollHeight;
            console.log("📤 App React -> Envoi hauteur au Parent :", height);
            window.parent.postMessage({ type: 'setHeight', height: height }, '*');
        };

        // On écoute les signaux de "blocage" envoyés par les sous-composants
        const handleManualControl = (event) => {
            if (event.data.type === 'startManualResize') isManualResizing = true;
            if (event.data.type === 'endManualResize') {
                isManualResizing = false;
                setTimeout(sendHeight, 150); // Petit check final une fois fini
            }
        };

        window.addEventListener('message', handleManualControl);
        window.addEventListener('resize', sendHeight);
        const observer = new MutationObserver(sendHeight);
        observer.observe(document.body, { attributes: true, childList: true, subtree: true });

        return () => {
            window.removeEventListener('resize', sendHeight);
            window.removeEventListener('message', handleManualControl);
            observer.disconnect();
        };
    }, []);

    useEffect(() => {
        if (currentStep > 0) {
            // LOG DE DÉBOGAGE
            console.log("⬆️ App React -> Demande de Scroll au Parent (Step: " + currentStep + ")");
            window.parent.postMessage({ type: 'scrollToTop' }, '*');
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [currentStep]);

    useEffect(() => {
        setIsClient(true);
    }, []);



    const [isPartnerMode, setIsPartnerMode] = useState(() => {
        if (typeof window !== 'undefined') {
            const path = window.location.pathname;
            return path.includes('/partenaires') || path.includes('/calculette');
        }
        return false;
    });
    const [isCalculatorMode, setIsCalculatorMode] = useState(() => {
        if (typeof window !== 'undefined') {
            return window.location.pathname.includes('/calculette');
        }
        return false;
    });

    // Calculette : mot de passe (session commerciale vérifiée par le serveur)
    const [calcSession, setCalcSession] = useCalcSession(isCalculatorMode);

    const pricingData = calculatePrice;
    const salesRep = SALES_REPS[formData.salesRep] || null;

    // Navigation intelligente avec écran de chargement
    const handleNavigationNext = async () => {
        if (!isStepValid()) return;

        // Détecter ce qu'on est en train de faire selon le mode
        const isGeneratingQuote = currentStep === 3;
        const isCheckingStock = (!isCalculatorMode && !isPartnerMode && currentStep === 2) || ((isCalculatorMode || isPartnerMode) && currentStep === 1);

        if (isCheckingStock || isGeneratingQuote) {
            setProcessingType(isCheckingStock ? 'stock' : 'price');
            setIsProcessingStep(true);

            try {
                await handleNext(isCalculatorMode, showMessage);
            } catch (e) {
                console.error("Blocage navigation", e);
            } finally {
                setTimeout(() => setIsProcessingStep(false), 800);
            }
        } else {
            handleNext(isCalculatorMode, showMessage);
        }
    };

    // --- RENDER ---
    if (!isClient) return null;
    if (isCalculatorMode && calcSession === 'checking') {
        return <div className='min-h-screen flex items-center justify-center'><Loader2 className='w-10 h-10 text-[#BE2A55] animate-spin' /></div>;
    }
    if (isCalculatorMode && calcSession !== 'ok') return <CalcGate onUnlock={() => setCalcSession('ok')} />;
    // 1. Écran de chargement (Transition)
    if (isProcessingStep) {
        return (
            <div className='min-h-[450px] flex items-center justify-center p-6 bg-white rounded-3xl'>
                <div className='text-center space-y-6 animate-in fade-in duration-500'>
                    <Loader2 className="w-16 h-16 text-[#BE2A55] animate-spin mx-auto" />
                    <div>
                        <h3 className="text-2xl font-black text-gray-900">
                            {processingType === 'stock' ? t('step2.check.availability') : t(site.endAction === 'lead' ? 'loading.lead.title' : 'loading.quote_generation.title')}
                        </h3>
                        <p className="text-gray-500 font-medium italic">
                            {processingType === 'stock'
                                ? t('step2.check.analysis', { date: formData.eventDate?.split('-').reverse().join('/') })
                                : t(site.endAction === 'lead' ? 'loading.lead.subtitle' : 'loading.quote_generation.subtitle')}
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    // 2. Écran Principal
    return (
        <div className='min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-6 px-2 font-sans text-gray-900'>
            <div id="custom-alert" className="fixed top-4 right-4 bg-red-500 text-white p-4 rounded-lg shadow-xl z-50 hidden"></div>

            <div className='max-w-4xl mx-auto'>
                {(isCalculatorMode || isPartnerMode) && (
                    <div className="mb-8 text-center">
                        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                            {isCalculatorMode
                                ? (salesRep ? t('form.title.calc_named', { name: salesRep.name }) : t('form.title.calc'))
                                : t('form.title.partner')}
                        </h1>
                        {isCalculatorMode && salesRep && (
                            <p className="mt-2 text-sm font-medium text-gray-500">
                                {t('form.calc.sales_note', { name: salesRep.name, email: salesRep.email })}
                            </p>
                        )}
                    </div>
                )}
                <div className='bg-white rounded-[2.5rem] shadow-2xl p-4 sm:p-10 border border-gray-100'>

                    {/* --- BARRE DE PROGRESSION (Steps 1, 2, 3) --- */}
                    {currentStep > 0 && currentStep <= 3 && (
                        <div className="mb-10 px-4 md:px-12 pt-2">
                            <div className="relative flex items-center justify-between">
                                <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-1 bg-gray-100 rounded-full z-0" />

                                {/* Calcul dynamique de la largeur de la barre colorée */}
                                {(() => {
                                    const stepsArray = (isPartnerMode || isCalculatorMode) ? [1, 2] : [1, 2, 3];
                                    const width = ((currentStep - 1) / (stepsArray.length - 1)) * 100;
                                    return (
                                        <>
                                            <div
                                                className="absolute left-0 top-1/2 transform -translate-y-1/2 h-1 bg-[#BE2A55] rounded-full z-0 transition-all duration-500 ease-out"
                                                style={{ width: `${width}%` }}
                                            />
                                            {stepsArray.map((step) => {
                                                const isActive = currentStep === step;
                                                const isCompleted = currentStep > step;
                                                const stepTitle = (isPartnerMode || isCalculatorMode)
                                                    ? (step === 1 ? 'Infos' : 'Configuration')
                                                    : t(`nav.step${step}`);

                                                return (
                                                    <div key={step} className="relative z-10 flex flex-col items-center group cursor-default">
                                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-sm border-4 transition-all duration-300 ${isActive ? 'bg-[#BE2A55] text-white border-[#BE2A55] scale-110 shadow-lg' : isCompleted ? 'bg-[#BE2A55] text-white border-[#BE2A55]' : 'bg-white text-gray-300 border-gray-100'}`}>
                                                            {isCompleted ? <Check className="w-5 h-5" /> : step}
                                                        </div>
                                                        <div className={`absolute -bottom-6 whitespace-nowrap text-[10px] font-bold uppercase tracking-widest transition-colors duration-300 ${isActive ? 'text-[#BE2A55]' : 'text-gray-300'}`}>
                                                            {stepTitle}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </>
                                    );
                                })()}
                            </div>
                        </div>
                    )}

                    {currentStep === 0 && (
                        <Step0Auth
                            formData={formData}
                            setFormData={setFormData}
                            isCalculatorMode={isCalculatorMode}
                            t={t}
                            lang={lang}
                            setLang={setLang}
                            onNext={() => setCurrentStep(1)}
                        />
                    )}
                    {currentStep === 1 && (
                        (isPartnerMode || isCalculatorMode) ?
                            <Step1AxonautDetails formData={formData} setFormData={setFormData} customColor={customColor} t={t} /> :
                            <Step1Event formData={formData} setFormData={setFormData} lang={lang} setLang={setLang} t={t} site={site} zone={zone} />
                    )}

                    {currentStep === 2 && (
                        <Step2Config formData={formData} setFormData={setFormData} pricingData={pricingData} isPartnerClient={isPartnerClient} priceDisplayType={(isPartnerMode || isCalculatorMode) ? "RealPrice" : "None"} t={t} site={site} zone={zone} />
                    )}

                    {currentStep === 3 && <Step3Contact formData={formData} setFormData={setFormData} t={t} site={site} lang={lang} />}

                    {/* STEP 4 : MAINTENANT C'EST LA FINALE */}
                    {currentStep === 4 && (
                        <Step4Recap
                            formData={formData}
                            setFormData={setFormData}
                            pricingData={pricingData}
                            customColor={customColor}
                            onValidate={() => setCurrentStep(5)}
                            handleEditRequest={handlePrev}
                            isSubmitting={isSubmitting}
                            t={t}
                            triggerWebhook={triggerWebhook}
                            isPartnerMode={isPartnerMode}
                            isCalculatorMode={isCalculatorMode}
                            handleSubmit={handleSubmit}
                            showMessage={showMessage}
                            lang={lang}
                            site={site}
                        />
                    )}

                    {/* STEP 5 : SUCCÈS FINAL */}
                    {currentStep === 5 && (
                        isCalculatorMode ? (
                            <Step5SalesTeam formData={formData} onReset={resetForm} onBack={() => setCurrentStep(4)} />
                        ) : (
                            <Step5Success t={t} formData={formData} onReset={resetForm} onBack={() => setCurrentStep(4)} />
                        )
                    )}

                    {/* Navigation classique pour 1, 2, 3 */}
                    {currentStep > 0 && currentStep < 4 && (
                        <div className='flex justify-between mt-12 pt-8 border-t border-gray-100'>
                            {((isCalculatorMode || isPartnerMode) ? currentStep > 0 : currentStep > 1) ? (
                                <button onClick={handlePrev} className='px-6 py-3 border-2 border-gray-200 rounded-2xl font-bold text-gray-600 hover:bg-gray-50 flex items-center gap-2'>
                                    <ChevronLeft className='w-5 h-5' /> {t('nav.prev')}
                                </button>
                            ) : <div />}

                            <button
                                onClick={handleNavigationNext}
                                disabled={!isStepValid() || isSubmitting}
                                className={`px-10 py-4 rounded-2xl font-black flex items-center gap-3 shadow-lg transition-all ${isStepValid() ? 'bg-[#BE2A55] text-white hover:scale-105' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                            >
                                {isSubmitting ? (
                                    <><Loader2 className="w-5 h-5 animate-spin" /> {t('nav.submitting')}</>
                                ) : (
                                    <>
                                        <span>
                                            {currentStep === 3
                                                ? t('nav.receiving')
                                                : ((isCalculatorMode || isPartnerMode) && currentStep === 2 ? "Voir le récapitulatif" : t('nav.next'))
                                            }
                                        </span>
                                        <ChevronRight className='w-6 h-6' />
                                    </>
                                )}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}