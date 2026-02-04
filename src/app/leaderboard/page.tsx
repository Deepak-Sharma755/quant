"use client";
import { useState, useEffect } from 'react';

type Entry = {
    id: number;
    name: string;
    score: number;
    country: string;
};

export default function LeaderboardPage() {
    const [entries, setEntries] = useState<Entry[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/leaderboard')
            .then(res => res.json())
            .then(data => {
                if (data.rows) setEntries(data.rows);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    return (
        <div className="container" style={{ padding: '6rem 2rem', maxWidth: '800px' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>Global Leaderboard</h1>
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '3rem' }}>
                Top performers in the Interview Simulator.
            </p>

            <div className="journal-panel">
                {loading ? (
                    <div style={{ textAlign: 'center', padding: '2rem' }}>Loading ranks...</div>
                ) : (
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid #eee', textAlign: 'left' }}>
                                <th style={{ padding: '1rem' }}>Rank</th>
                                <th style={{ padding: '1rem' }}>User</th>
                                <th style={{ padding: '1rem' }}>Country</th>
                                <th style={{ padding: '1rem', textAlign: 'right' }}>Score</th>
                            </tr>
                        </thead>
                        <tbody>
                            {entries.length === 0 ? (
                                <tr><td colSpan={4} style={{ textAlign: 'center', padding: '2rem' }}>No records yet. Be the first!</td></tr>
                            ) : (
                                entries.map((row, idx) => (
                                    <tr key={row.id || idx} style={{ borderBottom: '1px solid #f0f0f0' }}>
                                        <td style={{ padding: '1rem', fontWeight: 700, color: idx < 3 ? 'var(--accent-primary)' : 'inherit' }}>
                                            #{idx + 1}
                                        </td>
                                        <td style={{ padding: '1rem', fontFamily: 'var(--font-serif)' }}>{row.name}</td>
                                        <td style={{ padding: '1rem' }}>{row.country}</td>
                                        <td style={{ padding: '1rem', textAlign: 'right', fontFamily: 'var(--font-mono)' }}>{row.score}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                )}
            </div>

            <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    Scores are automatically submitted after completing a Full Interview Session.
                </p>
            </div>
        </div>
    );
}
