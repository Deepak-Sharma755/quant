"use client";
import { useState, useEffect } from 'react';
import { questions } from '@/data/questions';

export default function GamePage() {
    const [gameState, setGameState] = useState<'SETUP' | 'PLAYING' | 'REVIEW'>('SETUP');
    const [config, setConfig] = useState({ duration: 120, difficulty: 'Medium', company: 'Any' });
    const [timeLeft, setTimeLeft] = useState(0);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [sessionQuestions, setSessionQuestions] = useState<typeof questions>([]);
    const [showSolution, setShowSolution] = useState(false);

    // Unique companies
    const companies = ['Any', ...Array.from(new Set(questions.map(q => q.category))).sort()];

    const startInterview = () => {
        // Select 3 random questions based on filters
        let pool = questions;
        if (config.company !== 'Any') {
            pool = pool.filter(q => q.category === config.company);
        }
        // Shuffle and pick 3
        const shuffled = [...pool].sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, 3);

        setSessionQuestions(selected);
        setCurrentQuestionIndex(0);
        setTimeLeft(config.duration); // Seconds per question
        setShowSolution(false);
        setGameState('PLAYING');
    };

    const nextQuestion = () => {
        if (currentQuestionIndex < sessionQuestions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
            setTimeLeft(config.duration);
            setShowSolution(false);
        } else {
            setGameState('REVIEW');
        }
    };

    useEffect(() => {
        let timer: NodeJS.Timeout;
        if (gameState === 'PLAYING' && timeLeft > 0) {
            timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
        }
        return () => clearInterval(timer);
    }, [gameState, timeLeft]);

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
                        Note: 3 randomized questions will be presented.
                    </p>
                </div>
            )}

            {gameState === 'PLAYING' && sessionQuestions.length > 0 && (
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', alignItems: 'center' }}>
                        <div className="academic-tag">Question {currentQuestionIndex + 1} of {sessionQuestions.length}</div>
                        <div style={{ fontSize: '1.5rem', fontFamily: 'var(--font-mono)', color: timeLeft < 30 ? '#A6341B' : 'var(--text-ink)' }}>
                            {formatTime(timeLeft)}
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

                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: 'auto' }}>
                            <button className="btn btn-secondary" onClick={() => setShowSolution(!showSolution)}>
                                {showSolution ? 'Hide Solution' : 'Peek Solution'}
                            </button>
                            <button className="btn btn-primary" onClick={nextQuestion}>
                                {currentQuestionIndex === sessionQuestions.length - 1 ? 'Finish' : 'Next Question →'}
                            </button>
                        </div>

                        {showSolution && (
                            <div className="math-block" style={{ marginTop: '2rem' }}>
                                <strong>Answer:</strong> {sessionQuestions[currentQuestionIndex].answer}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {gameState === 'REVIEW' && (
                <div className="journal-panel" style={{ textAlign: 'center' }}>
                    <h2 style={{ marginBottom: '1.5rem' }}>Session Finished</h2>
                    <p style={{ marginBottom: '2rem', fontFamily: 'var(--font-serif)' }}>
                        You have completed the mock interview. Activity has been logged.
                    </p>
                    <button className="btn btn-primary" onClick={() => setGameState('SETUP')}>
                        Back to Start
                    </button>
                </div>
            )}
        </div>
    );
}
