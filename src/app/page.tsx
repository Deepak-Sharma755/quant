import Link from "next/link";

export default function Home() {
  return (
    <div className="container">
      {/* Abstract / Hero */}
      <section className="section-padding" style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto', paddingTop: '8rem' }}>
        <p className="academic-tag" style={{ marginBottom: '2rem', display: 'inline-block' }}>EST. 2026 • CAMBRIDGE, MA</p>

        <h1 style={{ marginBottom: '2rem', fontSize: '3.5rem' }}>
          Master the <br /> Quantitative Interview
        </h1>

        <div style={{ height: '4px', width: '60px', background: 'var(--accent-primary)', margin: '0 auto 2.5rem' }}></div>

        <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '3.5rem', fontFamily: 'var(--font-serif)', fontStyle: 'italic', maxWidth: '650px', margin: '0 auto 4rem' }}>
          "The definitive collection of 595+ real interview questions. Only rigorous probability and logic puzzles with detailed solutions."
        </p>

        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
          <Link href="/questions" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1rem' }}>
            Start Practicing
          </Link>
          <Link href="/games" className="btn btn-secondary" style={{ padding: '1rem 2.5rem', fontSize: '1rem' }}>
            Training Modules
          </Link>
        </div>
      </section>

      {/* Methodology / Features */}
      <section style={{ paddingBottom: '8rem' }}>
        <div className="divider"></div>
        <div className="feature-grid">
          <div className="journal-panel">
            <span style={{ fontSize: '2rem', display: 'block', marginBottom: '1rem', opacity: 0.3 }}>I.</span>
            <h3 style={{ marginBottom: '1rem' }}>Organized Library</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
              Questions sorted by company (Jane Street, Citadel, etc.) and topic. Find exactly what you need to study.
            </p>
          </div>

          <div className="journal-panel">
            <span style={{ fontSize: '2rem', display: 'block', marginBottom: '1rem', opacity: 0.3 }}>II.</span>
            <h3 style={{ marginBottom: '1rem' }}>Timed Simulation</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
              Practice under real interview pressure with our timed modes. Improve your speed and accuracy.
            </p>
          </div>

          <div className="journal-panel">
            <span style={{ fontSize: '2rem', display: 'block', marginBottom: '1rem', opacity: 0.3 }}>III.</span>
            <h3 style={{ marginBottom: '1rem' }}>Detailed Solutions</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
              Get step-by-step explanations and derivations for every problem to understand the key concepts.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '3rem 0', borderTop: '1px solid #E2E8F0', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem', fontFamily: 'var(--font-serif)' }}>
        <p>© MMXVI • QUANT PREP RESEARCH GROUP</p>
      </footer>
    </div>
  );
}
