"use client";
import { useParams, useRouter } from 'next/navigation';
import { questions } from '@/data/questions';
import { useAuth } from '@/context/AuthContext';
import { useState, use } from 'react';
import Link from 'next/link';
import PeerReview from '@/components/PeerReview';

export default function QuestionDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const unwrappedParams = use(params);
    const id = parseInt(unwrappedParams.id);
    const question = questions.find(q => q.id === id);

    const { user, profileCompletion, updateSRS, addActivity } = useAuth();
    const router = useRouter();

    const [showHint, setShowHint] = useState(false);
    const [showSolution, setShowSolution] = useState(false);
    const [srsQueued, setSrsQueued] = useState(false);

    if (!question) {
        return <div className="container" style={{ paddingTop: '5rem' }}>Question not found.</div>;
    }

    const isAuthLocked = question.requiresLogin && !user;
    const isProfileLocked = user && question.difficulty === 'Hard' && profileCompletion < 80;
    const isLocked = isAuthLocked || isProfileLocked;

    const handleReveal = () => {
        setShowSolution(true);
        addActivity(new Date().toISOString().split('T')[0]);
    };

    const handleSRS = (quality: number) => {
        updateSRS(question.id, quality);
        setSrsQueued(true);
    };

    return (
        <div className="container" style={{ padding: '4rem 2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <Link href="/questions" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    <span>←</span> Back to Library
                </Link>
                {user && (
                    <button
                        onClick={() => handleSRS(3)}
                        className="btn btn-secondary"
                        style={{ fontSize: '0.75rem', padding: '0.4rem 1rem' }}
                        disabled={srsQueued}
                    >
                        {srsQueued ? 'Added to Review' : 'Review Later'}
                    </button>
                )}
            </div>

            <article style={{ background: 'var(--bg-card)', border: '1px solid #E2E8F0', padding: '4rem 3rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
                {/* Header */}
                <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
                    <div className="meta-label" style={{ marginBottom: '1rem' }}>
                        {question.category} • ID #{question.id}
                    </div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', lineHeight: 1.2 }}>{question.title}</h1>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <span className="academic-tag">Difficulty: {question.difficulty}</span>
                        <span className="academic-tag">Status: Verified</span>
                    </div>
                </header>

                <div className="divider"></div>

                {/* Content */}
                <section style={{ marginBottom: '4rem' }}>
                    <h3 className="meta-label" style={{ color: 'var(--accent-primary)', marginBottom: '1rem' }}>Problem</h3>
                    <div style={{ fontSize: '1.15rem', lineHeight: 1.8, marginBottom: '2rem', fontFamily: 'var(--font-serif)' }}>
                        {isLocked ? (
                            <div style={{ padding: '3rem', background: '#F8FAFC', border: '1px dashed #CBD5E0', textAlign: 'center' }}>
                                <p style={{ marginBottom: '1rem', fontStyle: 'italic', color: 'var(--text-muted)' }}>
                                    {isProfileLocked
                                        ? "This advanced problem requires 80% profile completion to access."
                                        : "This content is restricted to signed-in users."}
                                </p>
                                <Link
                                    href={isProfileLocked ? "/profile" : "/auth"}
                                    className="btn btn-primary"
                                >
                                    {isProfileLocked ? "Complete Profile" : "Sign In to View"}
                                </Link>
                            </div>
                        ) : (
                            question.content
                        )}
                    </div>
                </section>

                {/* Derivation Area */}
                {!isLocked && (
                    <section>
                        <h3 className="meta-label" style={{ color: 'var(--accent-primary)', marginBottom: '1rem' }}>Solution</h3>

                        <div style={{ marginBottom: '2rem' }}>
                            <button
                                onClick={() => setShowHint(!showHint)}
                                style={{
                                    border: 'none',
                                    background: 'none',
                                    color: 'var(--text-muted)',
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '0.85rem',
                                    cursor: 'pointer',
                                    textDecoration: 'underline'
                                }}
                            >
                                {showHint ? '[-] Hide Hint' : '[+] Show Hint'}
                            </button>
                            {showHint && (
                                <div style={{ marginTop: '1rem', padding: '1rem', background: '#FFFBEB', border: '1px solid #FCD34D', color: '#92400E', fontSize: '0.95rem' }}>
                                    <em>Hint:</em> {question.hint}
                                </div>
                            )}
                        </div>

                        {!showSolution ? (
                            <div style={{ textAlign: 'center', padding: '3rem 0', background: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                                <button onClick={handleReveal} className="btn btn-primary">
                                    Show Full Solution
                                </button>
                            </div>
                        ) : (
                            <div className="math-block" style={{ position: 'relative' }}>
                                <div style={{ position: 'absolute', top: '-10px', left: '20px', background: '#F8FAFC', padding: '0 0.5rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
                                    ANSWER
                                </div>
                                <div style={{ marginBottom: '1.5rem', fontSize: '1.25rem', fontWeight: 600 }}>
                                    {question.answer}
                                </div>
                                <div style={{ color: 'var(--text-muted)', fontSize: '1rem', fontFamily: 'var(--font-serif)' }}>
                                    {question.explanation}
                                </div>

                                <div style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '1px dashed #E2E8F0', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                    <span className="meta-label" style={{ marginBottom: 0 }}>How was this?</span>
                                    <button onClick={() => handleSRS(1)} className="btn btn-secondary" style={{ padding: '0.3rem 0.8rem', fontSize: '0.7rem' }}>Hard</button>
                                    <button onClick={() => handleSRS(3)} className="btn btn-secondary" style={{ padding: '0.3rem 0.8rem', fontSize: '0.7rem' }}>Good</button>
                                    <button onClick={() => handleSRS(5)} className="btn btn-secondary" style={{ padding: '0.3rem 0.8rem', fontSize: '0.7rem' }}>Easy</button>
                                </div>
                            </div>
                        )}
                    </section>
                )}

                {!isLocked && <PeerReview questionId={question.id} />}
            </article>
        </div>
    );
}
