"use client";
import { questions } from '@/data/questions';
import { useAuth } from '@/context/AuthContext';
import { useState, useMemo } from 'react';
import Link from 'next/link';

export default function QuestionsPage() {
    const { user, profileCompletion } = useAuth();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    // Add unique categories
    const categories = ['All', ...Array.from(new Set(questions.map(q => q.category))).sort()];

    const filteredQuestions = useMemo(() => {
        return questions.filter(q => {
            const matchesSearch = q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                q.content.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = selectedCategory === 'All' || q.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    }, [searchQuery, selectedCategory]);

    return (
        <div className="container" style={{ paddingTop: '4rem', paddingBottom: '6rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <span className="meta-label">Question Bank</span>
                <h1 style={{ marginBottom: '1rem', marginTop: '0.5rem' }}>Full Collection</h1>
                <p style={{ fontFamily: 'var(--font-serif)', color: 'var(--text-muted)', fontSize: '1.2rem', fontStyle: 'italic' }}>
                    Listing {filteredQuestions.length} questions
                </p>
            </div>

            {/* Filter Bar */}
            <div style={{
                background: 'var(--bg-card)',
                padding: '1.5rem',
                border: '1px solid #E2E8F0',
                marginBottom: '3rem',
                display: 'flex',
                gap: '1rem',
                flexWrap: 'wrap'
            }}>
                <div style={{ flex: 1 }}>
                    <label className="meta-label">Search Query</label>
                    <input
                        type="text"
                        placeholder="Keyword or theorem..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{ fontFamily: 'var(--font-serif)' }}
                    />
                </div>
                <div style={{ minWidth: '200px' }}>
                    <label className="meta-label">Institution</label>
                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        style={{ fontFamily: 'var(--font-serif)' }}
                    >
                        {categories.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>
            </div>

            {/* Questions List - Table Style */}
            <div style={{ background: 'var(--bg-card)', border: '1px solid #E2E8F0' }}>
                {filteredQuestions.map((q, idx) => {
                    const isAuthLocked = q.requiresLogin && !user;
                    const isProfileLocked = user && q.difficulty === 'Hard' && profileCompletion < 80;
                    const isLocked = isAuthLocked || isProfileLocked;

                    return (
                        <div key={q.id} style={{
                            borderBottom: idx === filteredQuestions.length - 1 ? 'none' : '1px solid #E2E8F0',
                            transition: 'background 0.2s',
                            position: 'relative'
                        }}
                            className="hover:bg-gray-50"
                        >
                            <Link
                                href={isAuthLocked ? '/auth' : `/questions/${q.id}`}
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '0.5rem',
                                    padding: '1.5rem 2rem',
                                    textDecoration: 'none',
                                    borderBottom: 'none',
                                    cursor: 'pointer'
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#A0AEC0' }}>
                                        #{q.id.toString().padStart(4, '0')}
                                    </div>
                                    <span className="academic-tag">{q.category}</span>
                                </div>

                                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-ink)' }}>{q.title}</h3>

                                <p style={{
                                    color: 'var(--text-muted)',
                                    fontSize: '0.95rem',
                                    fontFamily: 'var(--font-serif)',
                                    display: '-webkit-box',
                                    WebkitLineClamp: 2,
                                    WebkitBoxOrient: 'vertical',
                                    overflow: 'hidden',
                                    lineHeight: 1.6
                                }}>
                                    {isLocked ? (
                                        <span style={{ fontStyle: 'italic', color: 'var(--text-muted)' }}>
                                            {isProfileLocked ? "Locked: Content requires 80% profile completion." : "Access Restricted. Sign in to view."}
                                        </span>
                                    ) : q.content}
                                </p>

                                <div style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{
                                        fontSize: '0.8rem',
                                        color: q.difficulty === 'Easy' ? 'green' : q.difficulty === 'Medium' ? 'goldenrod' : '#A6341B',
                                        fontWeight: 600,
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.05em'
                                    }}>
                                        {q.difficulty}
                                    </span>
                                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent-primary)' }}>
                                        Read Proof →
                                    </span>
                                </div>
                            </Link>
                        </div>
                    );
                })}
            </div>

            {/* Pagination Placeholder */}
            <div style={{ marginTop: '2rem', textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Page 1 of {Math.ceil(filteredQuestions.length / 50)}
            </div>
        </div>
    );
}
