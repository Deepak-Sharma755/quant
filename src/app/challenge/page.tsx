"use client";
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { questions } from '@/data/questions';

function ChallengeContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const seedParam = searchParams.get('seed');

    // If no seed, we are CREATING a challenge
    // If seed exists, we are PLAYING a challenge

    const [mode, setMode] = useState<'CREATE' | 'PLAY'>('CREATE');
    const [challengeLink, setChallengeLink] = useState('');

    // Play state
    const [sessionQuestions, setSessionQuestions] = useState<typeof questions>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState<string[]>([]); // User's answers
    const [startTime, setStartTime] = useState(0);
    const [endTime, setEndTime] = useState(0);
    const [gameState, setGameState] = useState<'INTRO' | 'RACING' | 'FINISHED'>('INTRO');
    const [inputVal, setInputVal] = useState('');

    useEffect(() => {
        if (seedParam) {
            setMode('PLAY');
            // Generate deterministic questions from seed
            const seed = parseInt(seedParam);
            const qCount = 5; // Fixed challenge size
            const indices: number[] = [];

            // Simple LCG PRNG
            let state = seed;
            const rand = () => {
                state = (state * 1664525 + 1013904223) % 4294967296;
                return state / 4294967296;
            };

            for (let i = 0; i < qCount; i++) {
                // Pick random index
                const idx = Math.floor(Math.abs(rand()) * questions.length);
                indices.push(idx);
            }

            setSessionQuestions(indices.map(i => questions[i]));
        }
    }, [seedParam]);

    const createChallenge = () => {
        const newSeed = Math.floor(Math.random() * 1000000);
        const url = `${window.location.origin}/challenge?seed=${newSeed}`;
        setChallengeLink(url);
    };

    const startRace = () => {
        setStartTime(Date.now());
        setGameState('RACING');
    };

    const submitAnswer = () => {
        // Just record answer and move on, grading at end
        setAnswers([...answers, inputVal]);
        setInputVal('');

        if (currentIndex < sessionQuestions.length - 1) {
            setCurrentIndex(prev => prev + 1);
        } else {
            setEndTime(Date.now());
            setGameState('FINISHED');
        }
    };

    if (mode === 'CREATE') {
        return (
            <div className="container" style={{ padding: '6rem 2rem', textAlign: 'center', maxWidth: '600px' }}>
                <h1 style={{ marginBottom: '2rem' }}>⚔️ Head-to-Head</h1>
                <p style={{ marginBottom: '2rem', color: 'var(--text-muted)' }}>
                    Challenge a friend to a 5-question sprint. The same questions, same order.
                </p>

                {!challengeLink ? (
                    <button className="btn btn-primary" onClick={createChallenge}>
                        Generate Challenge Link
                    </button>
                ) : (
                    <div className="journal-panel">
                        <p style={{ marginBottom: '1rem' }}>Share this link with your rival:</p>
                        <input
                            readOnly
                            value={challengeLink}
                            style={{ width: '100%', padding: '0.8rem', fontSize: '1rem', marginBottom: '1rem', fontFamily: 'monospace' }}
                            onClick={e => e.currentTarget.select()}
                        />
                        <button className="btn btn-secondary" onClick={() => {
                            navigator.clipboard.writeText(challengeLink);
                            alert("Copied!");
                        }}>Copy Link</button>

                        <div style={{ marginTop: '2rem' }}>
                            <p>Once you sent it, click below to start your own run.</p>
                            <a href={challengeLink} className="btn btn-primary">Start My Run</a>
                        </div>
                    </div>
                )}
            </div>
        );
    }

    // PLAY MODE
    if (gameState === 'INTRO') {
        return (
            <div className="container" style={{ padding: '6rem 2rem', textAlign: 'center', maxWidth: '600px' }}>
                <h1>Ready to Race?</h1>
                <p style={{ marginBottom: '2rem', marginTop: '1rem' }}>
                    5 Questions. Time starts when you click Go.
                </p>
                <button className="btn btn-primary" onClick={startRace} style={{ fontSize: '1.5rem', padding: '1rem 3rem' }}>
                    GO
                </button>
            </div>
        );
    }

    if (gameState === 'RACING') {
        const q = sessionQuestions[currentIndex];
        return (
            <div className="container" style={{ padding: '4rem 2rem', maxWidth: '800px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <div className="academic-tag">Question {currentIndex + 1} / {sessionQuestions.length}</div>
                    <div style={{ fontFamily: 'monospace' }}>Timer running...</div>
                </div>

                <div className="journal-panel">
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{q.title}</h2>
                    <p style={{ fontSize: '1.2rem', fontFamily: 'var(--font-serif)', marginBottom: '2rem' }}>{q.content}</p>

                    <input
                        value={inputVal}
                        onChange={e => setInputVal(e.target.value)}
                        placeholder="Answer..."
                        style={{ width: '100%', padding: '1rem', fontSize: '1.2rem', marginBottom: '1rem' }}
                        onKeyDown={e => e.key === 'Enter' && submitAnswer()}
                        autoFocus
                    />
                    <button className="btn btn-primary" onClick={submitAnswer}>Submit</button>
                </div>
            </div>
        );
    }

    if (gameState === 'FINISHED') {
        const timeSec = ((endTime - startTime) / 1000).toFixed(1);

        // Simple manual grading check for display
        const results = sessionQuestions.map((q, i) => {
            const userAns = answers[i]?.toLowerCase().replace(/[^a-z0-9]/g, '') || '';
            const correctAns = q.answer?.toLowerCase().replace(/[^a-z0-9]/g, '') || ''; // q.answer might be undefined by type, check fallback
            const isMatch = userAns === correctAns || (correctAns.includes(userAns) && userAns.length > 2);
            return { q, userAns: answers[i], correctAns: q.answer, isMatch };
        });

        const correctCount = results.filter(r => r.isMatch).length;

        return (
            <div className="container" style={{ padding: '6rem 2rem', maxWidth: '800px' }}>
                <div className="journal-panel" style={{ textAlign: 'center' }}>
                    <h1>Race Complete!</h1>
                    <div style={{ fontSize: '3rem', fontWeight: 700, color: 'var(--accent-primary)', margin: '1rem 0' }}>
                        {timeSec}s
                    </div>
                    <p style={{ fontSize: '1.2rem' }}>Score: {correctCount} / 5 (Est.)</p>

                    <div style={{ textAlign: 'left', marginTop: '3rem' }}>
                        <h3>Review</h3>
                        {results.map((r, i) => (
                            <div key={i} style={{ padding: '1rem 0', borderBottom: '1px solid #eee' }}>
                                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Q{i + 1}: {r.q.title}</div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem' }}>
                                    <span>You: <strong>{r.userAns}</strong></span>
                                    <span>Key: <strong>{r.correctAns}</strong></span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div style={{ marginTop: '2rem' }}>
                        <button className="btn btn-secondary" onClick={() => {
                            const text = `⚔️ Quant Duel\n⏱️ ${timeSec}s\n✅ ${correctCount}/5\nBeat me: ${window.location.href}`;
                            navigator.clipboard.writeText(text);
                            alert("Copied results!");
                        }}>
                            Share Score
                        </button>
                    </div>
                </div>
            </div>
        );
    }
    return null;
}

export default function ChallengePage() {
    return (
        <Suspense fallback={<div>Loading Challenge...</div>}>
            <ChallengeContent />
        </Suspense>
    );
}
