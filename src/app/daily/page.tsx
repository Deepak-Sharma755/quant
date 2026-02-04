"use client";
import { useState, useEffect } from 'react';
import { questions } from '@/data/questions';
import crypto from 'crypto';

export default function DailyPage() {
    const [question, setQuestion] = useState<typeof questions[0] | null>(null);
    const [revealed, setRevealed] = useState(false);
    const [dateStr, setDateStr] = useState('');

    useEffect(() => {
        // Get today's date UTC YYYY-MM-DD
        const now = new Date();
        const yyyy = now.getUTCFullYear();
        const mm = String(now.getUTCMonth() + 1).padStart(2, '0');
        const dd = String(now.getUTCDate()).padStart(2, '0');
        const str = `${yyyy}-${mm}-${dd}`;
        setDateStr(str);

        // Deterministic PRNG based on date string
        // Simple hash
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            hash = str.charCodeAt(i) + ((hash << 5) - hash);
        }

        // Pick question
        const index = Math.abs(hash) % questions.length;
        setQuestion(questions[index]);
    }, []);

    if (!question) return <div>Loading Daily...</div>;

    return (
        <div className="container" style={{ padding: '6rem 2rem', maxWidth: '800px', textAlign: 'center' }}>
            <div className="academic-tag" style={{ marginBottom: '1rem' }}>{dateStr}</div>
            <h1 style={{ marginBottom: '2rem' }}>Daily Quant #{question.id}</h1>

            <div className="journal-panel" style={{ textAlign: 'left', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{question.title}</h2>
                <div style={{ fontSize: '1.2rem', fontFamily: 'var(--font-serif)', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
                    {question.content}
                </div>
            </div>

            {!revealed ? (
                <button className="btn btn-primary" onClick={() => setRevealed(true)}>
                    Reveal Solution
                </button>
            ) : (
                <div className="journal-panel" style={{ background: '#f8fafc', textAlign: 'left', animation: 'fadeIn 0.5s' }}>
                    <div className="math-block">
                        <strong>Answer:</strong> {question.answer}
                    </div>
                    {question.explanation && (
                        <div style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>
                            <strong>Explanation:</strong> {question.explanation}
                        </div>
                    )}
                    <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                        <button className="btn btn-secondary" onClick={() => {
                            navigator.clipboard.writeText(`🧠 Daily Quant ${dateStr}\nSol: ${question.answer?.substring(0, 10)}...\nTry it: https://quant-prep.vercel.app/daily`);
                            alert("Copied to clipboard!");
                        }}>
                            Share Result 📋
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
