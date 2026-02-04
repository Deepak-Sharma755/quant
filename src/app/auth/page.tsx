"use client";
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function AuthPage() {
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [step, setStep] = useState<'EMAIL' | 'OTP'>('EMAIL');
    const [status, setStatus] = useState<string>('');
    const { loginWithEmail, verifyOtp } = useAuth();
    const router = useRouter();

    const handleEmailSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('Sending magic link...');
        const { error } = await loginWithEmail(email);
        if (error) {
            setStatus('Error: ' + error.message);
        } else {
            setStatus('Magic link sent! Check your inbox.');
            setStep('OTP'); // For this demo we'll assume they might want to enter OTP manually if enabled, but usually they just click the link.
        }
    };

    const handleOtpSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('Verifying...');
        const { error } = await verifyOtp(email, otp);
        if (error) {
            setStatus('Invalid code.');
        } else {
            setStatus('Success! Redirecting...');
            router.push('/profile');
        }
    };

    return (
        <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
            <div className="glass-panel" style={{ padding: '3rem', width: '100%', maxWidth: '450px', textAlign: 'center' }}>
                <h1 style={{ marginBottom: '2rem' }}>Sign In</h1>

                {step === 'EMAIL' ? (
                    <form onSubmit={handleEmailSubmit}>
                        <div style={{ marginBottom: '1.5rem', textAlign: 'left' }}>
                            <label>Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                placeholder="you@university.edu"
                                style={{ width: '100%', padding: '1rem', fontSize: '1rem' }}
                                required
                            />
                        </div>
                        <button className="btn btn-primary" style={{ width: '100%', padding: '1rem' }}>
                            Send Magic Link
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleOtpSubmit}>
                        <div style={{ marginBottom: '1.5rem', textAlign: 'left' }}>
                            <label>OTP Code (from email)</label>
                            <input
                                type="text"
                                value={otp}
                                onChange={e => setOtp(e.target.value)}
                                placeholder="123456"
                                style={{ width: '100%', padding: '1rem', fontSize: '1.5rem', textAlign: 'center', letterSpacing: '0.5em' }}
                                required // Assuming standard 6 digit OTP. 
                            />
                        </div>
                        <button className="btn btn-primary" style={{ width: '100%', padding: '1rem' }}>
                            Verify Code
                        </button>
                        <button type="button" onClick={() => setStep('EMAIL')} style={{ marginTop: '1rem', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                            ← Back to Email
                        </button>
                    </form>
                )}

                {status && (
                    <div style={{ marginTop: '2rem', padding: '1rem', background: '#F8FAFC', borderRadius: '4px', color: status.includes('Error') || status.includes('Invalid') ? '#ef4444' : 'var(--text-ink)' }}>
                        {status}
                    </div>
                )}
            </div>
        </div>
    );
}
