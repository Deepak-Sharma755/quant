"use client";
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';

type Comment = {
    id: string;
    author: string;
    text: string;
    date: string;
    upvotes: number;
};

export default function PeerReview({ questionId }: { questionId: number }) {
    const { user } = useAuth();
    const [comments, setComments] = useState<Comment[]>([]);
    const [newComment, setNewComment] = useState("");

    // Load comments simulating backend (from localStorage)
    useEffect(() => {
        const stored = localStorage.getItem('jq_comments');
        if (stored) {
            const allComments = JSON.parse(stored);
            setComments(allComments[questionId] || []);
        }
    }, [questionId]);

    const handlePost = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newComment.trim() || !user) return;

        const comment: Comment = {
            id: Date.now().toString(),
            author: user.profile?.name || user.email.split('@')[0],
            text: newComment,
            date: new Date().toISOString(),
            upvotes: 0
        };

        const updated = [comment, ...comments];
        setComments(updated);

        // Save to LS
        const stored = localStorage.getItem('jq_comments');
        const allComments = stored ? JSON.parse(stored) : {};
        allComments[questionId] = updated;
        localStorage.setItem('jq_comments', JSON.stringify(allComments));

        setNewComment("");
    };

    return (
        <section style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid #E2E8F0' }}>
            <h3 className="meta-label" style={{ color: 'var(--accent-primary)', marginBottom: '2rem' }}>Discussion</h3>

            {/* Input */}
            <form onSubmit={handlePost} style={{ marginBottom: '3rem' }}>
                <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder={user ? "Add a comment or alternative solution..." : "Sign in to participate in the discussion."}
                    disabled={!user}
                    style={{
                        width: '100%',
                        minHeight: '100px',
                        padding: '1rem',
                        marginBottom: '1rem',
                        fontFamily: 'var(--font-serif)',
                        background: '#FFFFFF',
                        border: '1px solid #E2E8F0',
                        fontSize: '1rem'
                    }}
                />
                <button type="submit" disabled={!user} className="btn btn-secondary">
                    Post Comment
                </button>
            </form>

            {/* List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {comments.map(c => (
                    <div key={c.id} style={{ paddingBottom: '2rem', borderBottom: '1px dashed #E2E8F0' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{c.author}</span>
                            <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{new Date(c.date).toLocaleDateString()}</span>
                        </div>
                        <p style={{ fontFamily: 'var(--font-serif)', lineHeight: 1.6 }}>{c.text}</p>
                    </div>
                ))}

                {comments.length === 0 && (
                    <p style={{ fontStyle: 'italic', color: 'var(--text-muted)' }}>No comments yet.</p>
                )}
            </div>
        </section>
    );
}
