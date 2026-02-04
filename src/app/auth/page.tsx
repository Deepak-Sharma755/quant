"use client";
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function AuthPage() {
    const [mode, setMode] = useState<'LOGIN' | 'REGISTER'>('LOGIN');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const router = useRouter();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (mode === 'REGISTER') {
            // New User Restriction: Popular Domains Only
            const popularDomains = /@(gmail|googlemail|outlook|hotmail|live|yahoo|proton|icloud|me)\./i;
            if (!popularDomains.test(email)) {
                setError("Registration requires a popular email provider (Gmail, Outlook, Yahoo, etc).");
                return;
            }
        }

        // Simulate Password Check
        if (password.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }

        login(email);
        router.push('/profile');
    };

    return (
        <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
            <div className="glass-panel" style={{ padding: '3rem', width: '100%', maxWidth: '450px' }}>
                <div style={{ display: 'flex', marginBottom: '2rem', borderBottom: '1px solid #E2E8F0' }}>
                    <button
                        onClick={() => setMode('LOGIN')}
                        style={{
                            flex: 1,
                            padding: '1rem',
                            background: 'none',
                            border: 'none',
                            borderBottom: mode === 'LOGIN' ? '2px solid var(--accent-primary)' : 'none',
                            fontWeight: mode === 'LOGIN' ? 700 : 400,
                            color: mode === 'LOGIN' ? 'var(--accent-primary)' : 'var(--text-muted)',
                            cursor: 'pointer'
                        }}
                    >
                        Sign In
                    </button>
                    <button
                        onClick={() => setMode('REGISTER')}
                        style={{
                            flex: 1,
                            padding: '1rem',
                            background: 'none',
                            border: 'none',
                            borderBottom: mode === 'REGISTER' ? '2px solid var(--accent-primary)' : 'none',
                            fontWeight: mode === 'REGISTER' ? 700 : 400,
                            color: mode === 'REGISTER' ? 'var(--accent-primary)' : 'var(--text-muted)',
                            cursor: 'pointer'
                        }}
                    >
                        New Account
                    </button>
                </div>

                <h2 style={{ marginBottom: '1rem', textAlign: 'center', fontSize: '1.5rem' }}>
                    {mode === 'LOGIN' ? 'Welcome Back' : 'Join QuantPrep'}
                </h2>

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1rem' }}>
                        <label>Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => { setEmail(e.target.value); setError(''); }}
                            placeholder="you@example.com"
                            required
                        />
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => { setPassword(e.target.value); setError(''); }}
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    {error && <p style={{ color: '#ef4444', marginBottom: '1rem', fontSize: '0.9rem', background: 'rgba(239,68,68,0.1)', padding: '0.5rem', borderRadius: '4px' }}>{error}</p>}

                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                        {mode === 'LOGIN' ? 'Sign In' : 'Create Account'}
                    </button>
                </form>

                <p style={{ marginTop: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem', textAlign: 'center' }}>
                    {mode === 'REGISTER' && "Note: We only accept personal email addresses from major providers to prevent spam."}
                    {mode === 'LOGIN' && "Forgot your password? Reset it here."}
                </p>
            </div>
        </div>
    );
}
