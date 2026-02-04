"use client";
import { useState, useRef, useEffect } from 'react';

export default function LabsPage() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [rolls, setRolls] = useState<number[]>([]);
    const [running, setRunning] = useState(false);

    useEffect(() => {
        if (!running) return;

        const interval = setInterval(() => {
            // Roll 20 dice, sum them up (Appx Normal Dist via CLT)
            // Range: 20 - 120. Mean: 70
            let sum = 0;
            for (let i = 0; i < 20; i++) sum += Math.floor(Math.random() * 6) + 1;

            setRolls(prev => {
                const newRolls = [...prev, sum];
                if (newRolls.length > 2000) return newRolls.slice(1000); // cap memory
                return newRolls;
            });
        }, 10); // fast

        return () => clearInterval(interval);
    }, [running]);

    useEffect(() => {
        const cvs = canvasRef.current;
        if (!cvs) return;
        const ctx = cvs.getContext('2d');
        if (!ctx) return;

        // Clear
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, cvs.width, cvs.height);

        if (rolls.length === 0) return;

        // Bucketize
        const counts: { [key: number]: number } = {};
        let maxCount = 0;
        rolls.forEach(r => {
            counts[r] = (counts[r] || 0) + 1;
            if (counts[r] > maxCount) maxCount = counts[r];
        });

        // Draw Histogram
        const barWidth = (cvs.width / 100); // 20 to 120 range is size 100

        ctx.fillStyle = '#3B82F6';
        for (let i = 20; i <= 120; i++) {
            const h = counts[i] || 0;
            const heightPx = (h / maxCount) * (cvs.height - 40);
            const x = (i - 20) * barWidth;
            const y = cvs.height - heightPx;

            ctx.fillRect(x, y, barWidth - 1, heightPx);
        }

        // Draw overlay text
        ctx.fillStyle = '#000';
        ctx.font = '16px monospace';
        ctx.fillText(`N = ${rolls.length}`, 20, 30);

    }, [rolls]);

    return (
        <div className="container" style={{ padding: '6rem 2rem' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Quant Lab: Monte Carlo</h1>
            <p style={{ textAlign: 'center', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
                Visualizing the Central Limit Theorem. We roll 20 dice and sum them up. Even though a single die is uniform (flat), the sum converges to a Normal Distribution (Bell Curve).
            </p>

            <div className="journal-panel" style={{ textAlign: 'center' }}>
                <canvas
                    ref={canvasRef}
                    width={800}
                    height={400}
                    style={{ width: '100%', maxWidth: '800px', border: '1px solid #ddd', marginBottom: '2rem' }}
                />

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <button className="btn btn-primary" onClick={() => setRunning(!running)}>
                        {running ? 'Stop Simulation' : 'Start Simulation'}
                    </button>
                    <button className="btn btn-secondary" onClick={() => { setRolls([]); setRunning(false); }}>
                        Reset
                    </button>
                </div>
            </div>
        </div>
    );
}
