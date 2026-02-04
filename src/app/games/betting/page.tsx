"use client";
import { useState } from 'react';

export default function BettingPage() {
    const [bankroll, setBankroll] = useState(100);
    const [round, setRound] = useState(1);
    const [scenario, setScenario] = useState<{ prob: number, payout: number, limit: number } | null>(null);
    const [bet, setBet] = useState('');
    const [history, setHistory] = useState<string[]>([]);

    const generateScenario = () => {
        // Simple Coin toss scenario
        // Edge: 51% to 60% win rate. Payout 1:1.
        const winProb = Math.floor(Math.random() * 20) + 40; // 40-60%
        setScenario({
            prob: winProb,
            payout: 1, // 1:1 payout
            limit: 100 // max bet
        });
        setBet('');
    };

    const placeBet = () => {
        if (!scenario) return;
        const betAmount = parseFloat(bet);
        if (isNaN(betAmount) || betAmount < 0 || betAmount > bankroll) {
            alert("Invalid bet amount");
            return;
        }

        // Simulate
        const roll = Math.random() * 100;
        const won = roll < scenario.prob;
        let change = 0;
        if (won) {
            change = betAmount * scenario.payout;
        } else {
            change = -betAmount;
        }

        const newBank = bankroll + change;
        setBankroll(newBank);
        setHistory(prev => [`Round ${round}: ${won ? 'WON' : 'LOST'} $${Math.abs(change).toFixed(2)}. (Prob: ${scenario.prob}%)`, ...prev]);
        setRound(r => r + 1);
        generateScenario();
    };

    if (!scenario) {
        generateScenario();
        return <div>Loading...</div>;
    }

    const kelly = (scenario.prob / 100 * (scenario.payout + 1) - 1) / scenario.payout;
    const kellyPercent = Math.max(0, kelly * 100).toFixed(1);

    return (
        <div className="container" style={{ padding: '6rem 2rem', maxWidth: '800px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <h1>Market Maker S1</h1>
                <div style={{ fontSize: '1.5rem', fontFamily: 'var(--font-mono)' }}>
                    Bankroll: <span style={{ color: bankroll >= 100 ? 'green' : 'red' }}>${bankroll.toFixed(2)}</span>
                </div>
            </div>

            <div className="journal-panel" style={{ marginBottom: '2rem' }}>
                <h3 style={{ marginBottom: '1rem' }}>Market Scenario #{round}</h3>
                <div style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
                    You are offered a bet with a <strong>{scenario.prob}% chance of winning</strong>.
                    <br />
                    Payout: <strong>1:{scenario.payout}</strong> (Even money, if 1:1).
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
                    <div style={{ flex: 1 }}>
                        <label>Bet Amount ($)</label>
                        <input
                            type="number"
                            value={bet}
                            onChange={e => setBet(e.target.value)}
                            style={{ width: '100%', padding: '0.8rem', fontSize: '1.2rem' }}
                            placeholder={`Max ${bankroll.toFixed(0)}`}
                        />
                    </div>
                    <button className="btn btn-primary" onClick={placeBet} style={{ marginBottom: '6px' }}>Place Bet</button>
                    <button className="btn btn-secondary" onClick={() => { setBet('0'); setTimeout(placeBet, 10); }} style={{ marginBottom: '6px' }}>Pass</button>
                </div>

                <details style={{ marginTop: '1.5rem', color: 'var(--text-muted)', cursor: 'pointer' }}>
                    <summary>Show Kelly Criterion Hint</summary>
                    <p style={{ marginTop: '0.5rem' }}>
                        Kelly Fraction = {kellyPercent}% of bankroll. (${(bankroll * parseFloat(kellyPercent) / 100).toFixed(2)})
                    </p>
                </details>
            </div>

            <div className="journal-panel">
                <h3>Transaction Log</h3>
                <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem', color: 'var(--text-muted)' }}>
                    {history.map((h, i) => <li key={i} style={{ padding: '0.5rem 0', borderBottom: '1px solid #eee' }}>{h}</li>)}
                </ul>
            </div>
        </div>
    );
}
