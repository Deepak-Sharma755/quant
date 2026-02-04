"use client";
import { useState, useEffect } from 'react';
import { questions } from '@/data/questions';

export default function GamePage() {
    const [gameState, setGameState] = useState<'SETUP' | 'PLAYING' | 'REVIEW'>('SETUP');
    const [config, setConfig] = useState({ duration: 120, difficulty: 'Medium', company: 'Any' });
    const [timeLeft, setTimeLeft] = useState(0);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [sessionQuestions, setSessionQuestions] = useState<typeof questions>([]);
    const [userAnswer, setUserAnswer] = useState('');
    const [feedback, setFeedback] = useState<'IDLE' | 'CORRECT' | 'INCORRECT' | 'REVEALED'>('IDLE');
    const [score, setScore] = useState({ correct: 0, total: 0 });

    // Unique companies
    const companies = ['Any', ...Array.from(new Set(questions.map(q => q.category))).sort()];

    const startInterview = () => {
        // Filter questions
        let pool = questions;
        if (config.company !== 'Any') {
            pool = pool.filter(q => q.category === config.company);
        }

        // Randomize ALL questions (no limit)
        const shuffled = [...pool].sort(() => 0.5 - Math.random());

        setSessionQuestions(shuffled);
        setCurrentQuestionIndex(0);
        setTimeLeft(config.duration); // Seconds per question
        setGameState('PLAYING');
        setFeedback('IDLE');
        setUserAnswer('');
        setScore({ correct: 0, total: 0 });
    };

    const normalize = (str: string) => str.toLowerCase().replace(/[^a-z0-9.]/g, '');

    const checkAnswer = () => {
        const correct = sessionQuestions[currentQuestionIndex].answer || "";
        const user = userAnswer;

        // Basic normalization check
        // We check if the user answer appears in the correct answer OR equality
        if (normalize(correct) === normalize(user) || (user.length > 2 && normalize(correct).includes(normalize(user)))) {
            setFeedback('CORRECT');
            setScore(prev => ({ ...prev, correct: prev.correct + 1, total: prev.total + 1 }));
        } else {
            setFeedback('INCORRECT');
            // We don't increment score yet, user can verify
        }
    };

    const handleSelfGrade = (isCorrect: boolean) => {
        if (isCorrect) {
            setScore(prev => ({ ...prev, correct: prev.correct + 1, total: prev.total + 1 }));
            setFeedback('CORRECT'); // Visually update
        } else {
            setScore(prev => ({ ...prev, total: prev.total + 1 }));
        }
        // Move next after short delay or manually? Let's verify then Show Next button.
        setFeedback('REVEALED');
    };

    const nextQuestion = () => {
        if (currentQuestionIndex < sessionQuestions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
            setTimeLeft(config.duration);
            setFeedback('IDLE');
            setUserAnswer('');
        } else {
            setGameState('REVIEW'); // End of pool
        }
    };

    const endGame = () => {
        setGameState('REVIEW');
    };

    useEffect(() => {
        let timer: NodeJS.Timeout;
        if (gameState === 'PLAYING' && timeLeft > 0 && feedback === 'IDLE') {
            timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
        }
        return () => clearInterval(timer);
    }, [gameState, timeLeft, feedback]);

    const formatTime = (s: number) => {
        const m = Math.floor(s / 60);
        const sec = s % 60;
        return `${m}:${sec.toString().padStart(2, '0')}`;
    };

    return (
        <div className="container" style={{ padding: '6rem 2rem', maxWidth: '800px' }}>
            <h1 style={{ marginBottom: '1rem', textAlign: 'center' }}>Interview Simulator</h1>
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '4rem', fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}>
                "Practice under real interview conditions."
            </p>

            {gameState === 'SETUP' && (
                <div className="journal-panel" style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <h3 style={{ marginBottom: '2rem', textAlign: 'center' }}>Configure Session</h3>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label>Target Company</label>
                        <select
                            value={config.company}
                            onChange={(e) => setConfig({ ...config, company: e.target.value })}
                        >
                            {companies.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label>Time per Question</label>
                        <select
                            value={config.duration}
                            onChange={(e) => setConfig({ ...config, duration: parseInt(e.target.value) })}
                        >
                            <option value={60}>Speed (1 min)</option>
                            <option value={120}>Standard (2 min)</option>
                            <option value={300}>Detailed (5 min)</option>
                        </select>
                    </div>

                    <button className="btn btn-primary" style={{ width: '100%', padding: '1rem' }} onClick={startInterview}>
                        Start Session
                    </button>
                    <p style={{ marginTop: '1rem', fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                        Note: Session continues until you choose to stop.
                    </p>
                </div>
            )}

            {gameState === 'PLAYING' && sessionQuestions.length > 0 && (
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', alignItems: 'center' }}>
                        <div className="academic-tag">Question {currentQuestionIndex + 1}</div>
                        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                            <div style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>
                                Score: {score.correct}/{score.total}
                            </div>
                            <div style={{ fontSize: '1.5rem', fontFamily: 'var(--font-mono)', color: timeLeft < 30 ? '#A6341B' : 'var(--text-ink)' }}>
                                {formatTime(timeLeft)}
                            </div>
                        </div>
                    </div>

                    <div className="journal-panel" style={{ minHeight: '300px', display: 'flex', flexDirection: 'column' }}>
                        <h2 style={{ fontSize: '1.8rem', marginBottom: '1.5rem' }}>
                            {sessionQuestions[currentQuestionIndex].title}
                        </h2>
                        <div style={{ fontSize: '1.1rem', fontFamily: 'var(--font-serif)', marginBottom: '2rem', lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>
                            {sessionQuestions[currentQuestionIndex].content}
                        </div>

                        <div className="divider"></div>

                        {/* Input Area */}
                        {feedback === 'IDLE' ? (
                            <div style={{ marginTop: '2rem' }}>
                                <label style={{ marginBottom: '0.5rem', display: 'block' }}>Your Answer</label>
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <input
                                        type="text"
                                        value={userAnswer}
                                        onChange={(e) => setUserAnswer(e.target.value)}
                                        placeholder="Type your answer here..."
                                        style={{ flex: 1, padding: '0.75rem', borderRadius: '4px', border: '1px solid #CBD5E0' }}
                                        onKeyDown={(e) => e.key === 'Enter' && checkAnswer()}
                                    />
                                    <button className="btn btn-primary" onClick={checkAnswer}>
                                        Submit
                                    </button>
                                </div>
                            </div>
                        ) : (
                            // Feedback Area
                            <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#F8FAFC', borderRadius: '8px' }}>
                                <div style={{ marginBottom: '1rem', fontSize: '1.2rem', fontWeight: 600, color: feedback === 'CORRECT' ? 'green' : '#A6341B' }}>
                                    {feedback === 'CORRECT' ? 'Correct!' : 'Incorrect / Check Solution'}
                                </div>

                                <div style={{ marginBottom: '1.5rem' }}>
                                    <strong>Correct Answer:</strong> {sessionQuestions[currentQuestionIndex].answer} <br />
                                    {sessionQuestions[currentQuestionIndex].explanation && (
                                        <div style={{ marginTop: '0.5rem', color: 'var(--text-muted)' }}>
                                            <strong>Explanation:</strong> {sessionQuestions[currentQuestionIndex].explanation}
                                        </div>
                                    )}
                                </div>

                                {feedback === 'INCORRECT' && (
                                    <div style={{ marginBottom: '1rem' }}>
                                        <p style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>My automated check might be wrong. Did you get it right?</p>
                                        <div style={{ display: 'flex', gap: '1rem' }}>
                                            <button className="btn btn-secondary" onClick={() => handleSelfGrade(true)} style={{ borderColor: 'green', color: 'green' }}>
                                                Yes, I was right
                                            </button>
                                            <button className="btn btn-secondary" onClick={() => handleSelfGrade(false)} style={{ borderColor: '#A6341B', color: '#A6341B' }}>
                                                No, I was wrong
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {(feedback === 'CORRECT' || feedback === 'REVEALED') && (
                                    <button className="btn btn-primary" onClick={nextQuestion}>
                                        Next Question →
                                    </button>
                                )}
                            </div>
                        )}

                        <div style={{ marginTop: 'auto', paddingTop: '2rem', textAlign: 'center' }}>
                            <button onClick={endGame} style={{ background: 'none', border: 'none', textDecoration: 'underline', color: 'var(--text-muted)', cursor: 'pointer' }}>
                                End Session
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {gameState === 'REVIEW' && (
                <div className="journal-panel" style={{ textAlign: 'center' }}>
                    <h2 style={{ marginBottom: '1.5rem' }}>Session Finished</h2>

                    <div style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--accent-primary)' }}>
                        {score.correct} / {score.total}
                    </div>

                    <p style={{ marginBottom: '2rem', fontFamily: 'var(--font-serif)' }}>
                        Questions Answered
                    </p>

                    <div style={{ marginBottom: '2rem' }}>
                        <button className="btn btn-secondary" onClick={() => {
                            // Submit to leaderboard
                            const userStr = localStorage.getItem('jq_user');
                            if (userStr) {
                                const user = JSON.parse(userStr);
                                fetch('/api/leaderboard', {
                                    method: 'POST',
                                    body: JSON.stringify({
                                        name: user.profile?.name || user.email.split('@')[0],
                                        score: score.correct * 100, // Simple scoring
                                        country: user.profile?.country || '🏳️'
                                    })
                                })
                                    .then(() => alert("Score submitted to Global Leaderboard!"))
                                    .catch(() => alert("Could not submit score."));
                            } else {
                                alert("Login not found. Sign in to track rank.");
                            }
                        }}>
                            Submit to Leaderboard 🏆
                        </button>
                    </div>

                    <button className="btn btn-primary" onClick={() => setGameState('SETUP')}>
                        Start New Session
                    </button>
                </div>
            )}
        </div>
    );
}
