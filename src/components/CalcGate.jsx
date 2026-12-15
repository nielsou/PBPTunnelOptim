// src/components/CalcGate.jsx
// Mot de passe de la calculette. Le contrôle réel est côté serveur (cookie signé, voir
// src/server/calcSession.js) : sans session, les routes refusent les fiches clients et les remises.
import React, { useEffect, useState } from 'react';
import { Loader2, Lock } from 'lucide-react';

export function useCalcSession(enabled) {
    const [state, setState] = useState(enabled ? 'checking' : 'ok');
    useEffect(() => {
        if (!enabled) return;
        fetch('/api/calc-session', { cache: 'no-store' })
            .then(r => r.json())
            .then(d => setState(d.ok ? 'ok' : 'locked'))
            .catch(() => setState('locked'));
    }, [enabled]);
    return [state, setState];
}

export function CalcGate({ onUnlock }) {
    const [password, setPassword] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    const submit = async (e) => {
        e.preventDefault();
        setBusy(true);
        setError('');
        try {
            const r = await fetch('/api/calc-session', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password }),
            });
            const d = await r.json().catch(() => ({}));
            if (r.ok && d.ok) onUnlock();
            else setError(d.error || 'Mot de passe incorrect');
        } catch {
            setError('Connexion impossible, réessayez.');
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className='min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6 font-sans text-gray-900'>
            <form onSubmit={submit} className='w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl p-10 border border-gray-100 space-y-6'>
                <div className='flex items-center gap-3'>
                    <div className='bg-pink-50 p-3 rounded-2xl'><Lock className='w-6 h-6 text-[#BE2A55]' /></div>
                    <div>
                        <h1 className='text-2xl font-black'>Calculette</h1>
                        <p className='text-sm text-gray-500'>Réservée à l'équipe commerciale</p>
                    </div>
                </div>
                <div>
                    <label htmlFor='calc-password' className='block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2'>Mot de passe</label>
                    <input
                        id='calc-password' type='password' inputMode='numeric' autoComplete='current-password' autoFocus
                        value={password} onChange={(e) => setPassword(e.target.value)}
                        className='w-full px-5 py-4 rounded-xl border border-gray-200 font-bold text-lg focus:outline-none focus:ring-2 focus:ring-[#BE2A55]'
                    />
                </div>
                {error && <p className='text-sm font-bold text-red-600'>{error}</p>}
                <button
                    type='submit' disabled={busy || !password}
                    className='w-full py-4 rounded-2xl bg-[#BE2A55] text-white font-black uppercase tracking-widest disabled:opacity-50 flex items-center justify-center gap-2'
                >
                    {busy ? <Loader2 className='w-5 h-5 animate-spin' /> : 'Entrer'}
                </button>
            </form>
        </div>
    );
}
