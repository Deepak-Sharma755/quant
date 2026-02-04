"use client";
import { useState, useEffect } from 'react';
import { useAuth, UserProfile } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Heatmap from '@/components/Heatmap';
import Link from 'next/link';

export default function ProfilePage() {
    const { user, updateProfile, profileCompletion } = useAuth();
    const router = useRouter();
    const [formData, setFormData] = useState<UserProfile>({});
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        if (!user) router.push('/auth');
        else setFormData(user.profile || {});
    }, [user, router]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setSaved(false);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updateProfile(formData);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    if (!user) return null;

    // Calculate SRS stats
    const srsItems = user.srs ? Object.values(user.srs) : [];
    const dueCount = srsItems.filter(i => new Date(i.nextReview) <= new Date()).length;
    const totalLearned = srsItems.length;

    return (
        <div className="container" style={{ padding: '4rem 2rem' }}>
            <h1 style={{ marginBottom: '2rem' }}>User Profile</h1>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem' }}>
                <div style={{ flex: '1 1 500px', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
                    {/* Activity Heatmap */}
                    <section className="journal-panel">
                        <h3 className="meta-label">Activity Log</h3>
                        <div style={{ marginBottom: '1.5rem', overflowX: 'auto' }}>
                            <Heatmap activity={user.activity || {}} />
                        </div>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                            Consistent daily practice leads to better interview performance.
                        </p>
                    </section>

                    {/* Profile Information */}
                    <section className="journal-panel">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                            <h3>Your Details</h3>
                            <div className="academic-tag">Completion: {profileCompletion}%</div>
                        </div>

                        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                            <div style={{ gridColumn: '1/-1' }}>
                                <label>Full Name</label>
                                <input name="name" value={formData.name || ''} onChange={handleChange} placeholder="Your Name" />
                            </div>
                            <div>
                                <label>Email</label>
                                <input name="officialEmail" value={formData.officialEmail || ''} onChange={handleChange} placeholder="email@example.com" />
                            </div>
                            <div>
                                <label>Age</label>
                                <input name="age" value={formData.age || ''} onChange={handleChange} placeholder="22" type="number" />
                            </div>
                            <div>
                                <label>Country</label>
                                <input name="country" value={formData.country || ''} onChange={handleChange} placeholder="Country" />
                            </div>
                            <div>
                                <label>University</label>
                                <input name="university" value={formData.university || ''} onChange={handleChange} placeholder="University Name" />
                            </div>
                            <div style={{ gridColumn: '1/-1' }}>
                                <label>Status</label>
                                <select name="status" value={formData.status || ''} onChange={handleChange}>
                                    <option value="">Select Status...</option>
                                    <option value="student">Student</option>
                                    <option value="employed">Employed</option>
                                    <option value="unemployed">Unemployed</option>
                                </select>
                            </div>

                            <div style={{ gridColumn: '1/-1', marginTop: '1rem' }}>
                                <button type="submit" className="btn btn-primary">Update Profile</button>
                                {saved && <span style={{ marginLeft: '1rem', color: 'var(--accent-primary)', fontSize: '0.9rem' }}>Saved.</span>}
                            </div>
                        </form>
                    </section>
                </div>

                {/* SRS Sidebar */}
                <aside style={{ flex: '1 1 250px' }}>
                    <div className="journal-panel" style={{ textAlign: 'center', marginBottom: '2rem' }}>
                        <h3 className="meta-label">Review Queue</h3>
                        <div style={{ fontSize: '4rem', fontWeight: 700, color: 'var(--accent-primary)', lineHeight: 1 }}>{dueCount}</div>
                        <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Questions Due</div>
                        <Link href="/questions?filter=due" className="btn btn-primary" style={{ width: '100%' }}>Start Review</Link>
                    </div>


                    <div className="journal-panel">
                        <h3 className="meta-label">Total Learned</h3>
                        <div style={{ fontSize: '2rem', fontWeight: 700 }}>{totalLearned}</div>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Questions mastered.</p>
                    </div>

                    <div className="journal-panel" style={{ marginTop: '2rem' }}>
                        <h3 className="meta-label">Data Management</h3>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                            Your data resides in your browser. Backup to keep it safe.
                        </p>
                        <button className="btn btn-secondary" style={{ width: '100%', marginBottom: '1rem' }} onClick={() => {
                            const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(user));
                            const downloadAnchorNode = document.createElement('a');
                            downloadAnchorNode.setAttribute("href", dataStr);
                            downloadAnchorNode.setAttribute("download", "quant_prep_backup.json");
                            document.body.appendChild(downloadAnchorNode);
                            downloadAnchorNode.click();
                            downloadAnchorNode.remove();
                        }}>
                            Download Backup
                        </button>

                        <label className="btn btn-secondary" style={{ width: '100%', display: 'block', textAlign: 'center', cursor: 'pointer' }}>
                            Restore from File
                            <input type="file" style={{ display: 'none' }} onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (!file) return;
                                const reader = new FileReader();
                                reader.onload = (event) => {
                                    try {
                                        const json = JSON.parse(event.target?.result as string);
                                        if (json.email) {
                                            localStorage.setItem('jq_user', JSON.stringify(json));
                                            window.location.reload();
                                        } else {
                                            alert("Invalid backup file.");
                                        }
                                    } catch (err) { alert("Error parsing file."); }
                                };
                                reader.readAsText(file);
                            }} />
                        </label>
                    </div>
                </aside>
            </div>
        </div>
    );
}
