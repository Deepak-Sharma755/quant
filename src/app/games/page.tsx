"use client";
import Link from 'next/link';

export default function GamesHub() {
    return (
        <div className="container" style={{ padding: '6rem 2rem', maxWidth: '1000px' }}>
            <h1 style={{ marginBottom: '1rem', textAlign: 'center', fontSize: '3rem' }}>Training Grounds</h1>
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '5rem', fontSize: '1.2rem', fontFamily: 'var(--font-serif)', maxWidth: '600px', margin: '0 auto 5rem' }}>
                "Quant trading is 10% theory, 90% execution. Sharpen your mind with our specialized training modules."
            </p>

            <div className="feature-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>

                {/* Module 1: Interview Sim */}
                <Link href="/games/interview" className="journal-panel" style={{ textDecoration: 'none', color: 'inherit', transition: 'transform 0.2s', cursor: 'pointer' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎙️</div>
                    <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>Interview Simulator</h3>
                    <p style={{ color: 'var(--text-muted)' }}>
                        Endless stream of probability puzzles and logic brainteasers. Simulate the pressure of a real interview loop.
                    </p>
                    <div style={{ marginTop: '2rem', color: 'var(--accent-primary)', fontWeight: 700 }}>Start Session →</div>
                </Link>

                {/* Module 2: Arithmetic */}
                <Link href="/games/arithmetic" className="journal-panel" style={{ textDecoration: 'none', color: 'inherit', transition: 'transform 0.2s', cursor: 'pointer' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚡</div>
                    <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>Mental Math Sprint</h3>
                    <p style={{ color: 'var(--text-muted)' }}>
                        2-digit multiplication, fractions, and percentages. You have 120 seconds to score as high as possible.
                    </p>
                    <div style={{ marginTop: '2rem', color: 'var(--accent-primary)', fontWeight: 700 }}>Start Sprint →</div>
                </Link>

                {/* Module 3: Betting */}
                <Link href="/games/betting" className="journal-panel" style={{ textDecoration: 'none', color: 'inherit', transition: 'transform 0.2s', cursor: 'pointer' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎲</div>
                    <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>Expected Value</h3>
                    <p style={{ color: 'var(--text-muted)' }}>
                        Evaluate bets based on probabilities. Practice the Kelly Criterion and risk management under uncertainty.
                    </p>
                    <div style={{ marginTop: '2rem', color: 'var(--accent-primary)', fontWeight: 700 }}>Enter Market →</div>
                </Link>

            </div>
        </div>
    );
}
