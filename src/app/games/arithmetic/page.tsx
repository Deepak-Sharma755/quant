"use client";
import { useState, useEffect, useRef } from 'react';

export default function ArithmeticPage() {
    const [gameState, setGameState] = useState<'IDLE' | 'PLAYING' | 'FINISHED'>('IDLE');
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(120);
    const [problem, setProblem] = useState({ text: '', answer: 0 });
    const [userAnswer, setUserAnswer] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    const generateProblem = () => {
        // Types: 2x2 mult, percentages, simple add/sub
        const type = Math.random();
        if (type < 0.4) {
            // Multiplication (11-99 * 2-19) typically
            const a = Math.floor(Math.random() * 90) + 10;
            const b = Math.floor(Math.random() * 19) + 2;
            setProblem({ text: `${a} × ${b}`, answer: a * b });
        } else if (type < 0.7) {
            // Percentages
            // X% of Y.
            const p = (Math.floor(Math.random() * 19) + 1) * 5; // 5, 10... 95
            const val = Math.floor(Math.random() * 20) * 10; // 0, 10, ... 200
            setProblem({ text: `${p}% of ${val}`, answer: (p / 100) * val });
        } else {
            // Addition/Subtraction large
            const a = Math.floor(Math.random() * 500) + 100;
            const b = Math.floor(Math.random() * 500) + 100;
            if (Math.random() > 0.5) {
                setProblem({ text: `${a} + ${b}`, answer: a + b });
            } else {
                setProblem({ text: `${a} - ${b}`, answer: a - b });
            }
        }
    };

    const startGame = () => {
        setScore(0);
        setTimeLeft(120);
        setGameState('PLAYING');
        generateProblem();
        setTimeout(() => inputRef.current?.focus(), 100);
    };

    const submitAnswer = (e: React.FormEvent) => {
        e.preventDefault();
        const floatVal = parseFloat(userAnswer);
        if (Math.abs(floatVal - problem.answer) < 0.01) {
            setScore(s => s + 1);
            generateProblem();
            setUserAnswer('');
        } else {
            // Shake effect or red border? For now just simple clear
            // Penalty? Maybe no penalty, just time lost.
            setUserAnswer('');
        }
    };

    useEffect(() => {
        if (gameState === 'PLAYING' && timeLeft > 0) {
            const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
            return () => clearInterval(timer);
        } else if (timeLeft === 0) {
            setGameState('FINISHED');
        }
    }, [gameState, timeLeft]);

    return (
        <div className="container" style={{ padding: '6rem 2rem', textAlign: 'center', maxWidth: '600px' }}>
            <h1 style={{ marginBottom: '2rem' }}>Mental Math Sprint</h1>

            {gameState === 'IDLE' && (
                <div className="journal-panel">
                    <p style={{ marginBottom: '2rem' }}>
                        Solve as many arithmetic problems as possible in 2 minutes. NO CALCULATORS allowed.
                    </p>
                    <button className="btn btn-primary" onClick={startGame}>Start Sprint</button>
                </div>
            )}

            {gameState === 'PLAYING' && (
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', fontSize: '1.5rem', fontFamily: 'var(--font-mono)' }}>
                        <div>Score: {score}</div>
                        <div style={{ color: timeLeft < 10 ? 'red' : 'inherit' }}>{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</div>
                    </div>

                    <div className="journal-panel" style={{ padding: '4rem 2rem' }}>
                        <div style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '3rem' }}>
                            {problem.text}
                        </div>
                        <form onSubmit={submitAnswer}>
                            <input
                                ref={inputRef}
                                type="number"
                                value={userAnswer}
                                onChange={e => setUserAnswer(e.target.value)}
                                style={{ fontSize: '2rem', padding: '1rem', width: '200px', textAlign: 'center', marginBottom: '1rem' }}
                                autoFocus
                            />
                            {/* Hidden submit for Enter key */}
                            <button type="submit" style={{ display: 'none' }}></button>
                        </form>
                        <p style={{ color: 'var(--text-muted)' }}>Press Enter to submit</p>
                    </div>
                </div>
            )}

            {gameState === 'FINISHED' && (
                <div className="journal-panel">
                    <h2 style={{ fontSize: '3rem', color: 'var(--accent-primary)', marginBottom: '1rem' }}>{score}</h2>
                    <p style={{ marginBottom: '2rem' }}>Problems Solved</p>
                    <button className="btn btn-primary" onClick={startGame}>Try Again</button>
                    <div style={{ marginTop: '1rem' }}>
                        <a href="/games" style={{ color: 'var(--text-muted)' }}>Back to Hub</a>
                    </div>
                </div>
            )}
        </div>
    );
}
