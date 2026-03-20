import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { Activity, Trophy, CalendarDays, DollarSign, Heart } from 'lucide-react';
import { api } from '../lib/api';

export default function Dashboard({ user, setUser }) {
    const [scoreInput, setScoreInput] = useState('');
    const [scores, setScores] = useState([]);

    useEffect(() => {
        if (user) setScores(user.scores || []);
    }, [user]);

    if (!user || user.role === 'admin') return <Navigate to="/login" />;
    if (user.subscription?.status !== 'active') return <Navigate to="/subscribe" />;

    const handleAddScore = (e) => {
        e.preventDefault();
        const updatedScores = api.addScore(user.id, scoreInput);
        if (updatedScores) {
            setScores(updatedScores);
            setUser({ ...user, scores: updatedScores });
            setScoreInput('');
        }
    };

    const charities = api.getCharities();
    const myCharity = charities.find(c => c.id === user.charityId);

    return (
        <div className="container p-8 fade-in">
            <div className="flex justify-between items-center mb-10">
                <div>
                    <h1 className="text-4xl text-gradient">Welcome, {user.name}</h1>
                    <p className="text-muted text-lg mt-2">Impact Dashboard & Performance Insights</p>
                </div>
                <div className="text-right">
                    <div className="badge badge-primary px-3 py-1 mb-2">Plan: {user.subscription.plan.toUpperCase()}</div>
                    <p className="text-sm text-muted">Renews: {user.subscription.renewalDate}</p>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-8 mb-10 delay-100">
                <div className="glass-card text-center relative overflow-hidden">
                    <Heart className="absolute top-4 right-4 text-secondary" style={{ opacity: 0.2 }} size={64} />
                    <h3 className="text-xl mb-4 text-muted">Your Impact</h3>
                    <h4 className="text-5xl font-bold text-gradient mb-2">{user.charityPercentage}%</h4>
                    <p className="text-sm">{myCharity ? `Supporting ${myCharity.name}` : 'Charity Not Setup'}</p>
                </div>

                <div className="glass-card text-center relative overflow-hidden">
                    <DollarSign className="absolute top-4 right-4 text-success" style={{ opacity: 0.2 }} size={64} />
                    <h3 className="text-xl mb-4 text-muted">Winnings</h3>
                    <h4 className="text-5xl font-bold text-gradient mb-2">${user.winnings || 0}</h4>
                    <p className="text-sm">Total Prize Winnings</p>
                </div>

                <div className="glass-card text-center relative overflow-hidden">
                    <Activity className="absolute top-4 right-4 text-primary" style={{ opacity: 0.2 }} size={64} />
                    <h3 className="text-xl mb-4 text-muted">Current Target</h3>
                    <h4 className="text-5xl font-bold text-gradient mb-2">{scores.length}/5</h4>
                    <p className="text-sm">Scores logged for next draw</p>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-8 delay-200">
                <div className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
                    <h3 className="text-2xl mb-4 flex items-center gap-2"><Trophy className="text-primary" /> Enter Stableford Score</h3>
                    <p className="text-muted text-sm mb-6">Enter scores between 1 and 45. The platform maintains a rolling window of your most recent 5 scores.</p>

                    <form className="flex gap-4 mb-8" onSubmit={handleAddScore}>
                        <input
                            type="number"
                            className="form-input flex-1"
                            min="1"
                            max="45"
                            placeholder="E.g., 36"
                            value={scoreInput}
                            onChange={e => setScoreInput(e.target.value)}
                            required
                        />
                        <button className="btn-primary" type="submit">Log Output</button>
                    </form>

                    <div className="scores-list space-y-4" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem', overflowY: 'auto', maxHeight: '300px' }}>
                        {scores.length === 0 ? <p className="text-center text-muted col-span-full py-8">No scores recorded. Start tracking!</p> : null}
                        {scores.map((s, idx) => (
                            <div key={s.id} className="flex justify-between items-center p-4 glass-card" style={{ padding: '1rem', marginBottom: 0 }}>
                                <span className="badge badge-primary">Recent {idx + 1}</span>
                                <span className="text-2xl font-bold">{s.score} pts</span>
                                <span className="text-sm text-muted flex items-center gap-1"><CalendarDays size={14} /> {s.date}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="glass-card flex flex-col items-center justify-center p-12 text-center" style={{ background: 'var(--bg-dark-acc)' }}>
                    <div className="mb-8" style={{ padding: '2rem', borderRadius: '50%', background: 'linear-gradient(135deg, rgba(99,102,241,0.1) 0%, rgba(236,72,153,0.1) 100%)' }}>
                        <Activity size={48} className="text-primary" />
                    </div>
                    <h3 className="text-3xl mb-4 font-headings">Monthly Intelligence</h3>
                    <p className="text-xl text-muted mb-6">Prize Pool Estimate: <span className="text-success font-bold">$15,400</span></p>

                    {scores.length === 5 ? (
                        <div className="badge badge-success px-4 py-3 text-lg" style={{ padding: '1rem 2rem', fontSize: '1rem' }}>
                            Fully Qualified — Good Luck
                        </div>
                    ) : (
                        <div className="badge badge-warning px-4 py-3 text-lg" style={{ padding: '1rem 2rem', fontSize: '1rem' }}>
                            Pending: {5 - scores.length} additional valid scores required
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
