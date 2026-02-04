import Link from 'next/link';

export default function Navbar() {
    return (
        <header style={{ borderBottom: '1px solid #E2E8F0', background: 'var(--bg-card)', position: 'sticky', top: 0, zIndex: 100 }}>
            <nav className="container" style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                height: '70px',
            }}>
                <Link href="/" style={{
                    fontSize: '1.4rem',
                    fontWeight: 700,
                    letterSpacing: '-0.02em',
                    fontFamily: 'var(--font-serif)',
                    color: 'var(--accent-primary)',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                }}>
                    <span style={{ fontSize: '1.8rem', lineHeight: 1 }}>§</span>
                    QuantPrep
                </Link>
                <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
                    <Link href="/questions" style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--text-muted)' }} className="font-sans">Library</Link>
                    <Link href="/games" style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--text-muted)' }} className="font-sans">Practice</Link>
                    <Link href="/challenge" style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--text-muted)' }} className="font-sans">Duel</Link>
                    <Link href="/daily" style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--text-muted)' }} className="font-sans">Daily</Link>
                    <Link href="/leaderboard" style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--text-muted)' }} className="font-sans">Ranks</Link>
                    <Link href="/labs" style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--text-muted)' }} className="font-sans">Labs</Link>
                    <Link href="/profile" style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--text-muted)' }} className="font-sans">Profile</Link>
                </div>
                <div>
                    <Link href="/auth" className="btn btn-primary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.8rem' }}>
                        Sign In
                    </Link>
                </div>
            </nav>
        </header>
    );
}
