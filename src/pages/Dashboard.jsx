import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { Activity, Trophy, CalendarDays, DollarSign, Heart, UploadCloud, AlertCircle } from 'lucide-react';
import { api } from '../lib/api';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard({ user, setUser }) {
    const [scoreInput, setScoreInput] = useState('');
    const [scores, setScores] = useState([]);

    useEffect(() => {
        if (user) setScores(user.scores || []);
    }, [user]);

    if (!user || user.role === 'admin') return <Navigate to="/login" />;
    if (user.subscription?.status !== 'active') return <Navigate to="/subscribe" />;

    const handleAddScore = async (e) => {
        e.preventDefault();
        const updatedScores = await api.addScore(user.id, scoreInput);
        if (updatedScores) {
            setScores(updatedScores);
            setUser({ ...user, scores: updatedScores });
            setScoreInput('');
        }
    };

    const [myCharity, setMyCharity] = useState(null);
    useEffect(() => {
        const fetchC = async () => {
            const charities = await api.getCharities();
            setMyCharity(charities.find(c => c.id === user?.charityId));
        };
        if (user) fetchC();
    }, [user]);

    const handleUploadProof = async () => {
        const u = await api.uploadProof(user.id, "mock_file.png");
        setUser(u);
    };

    return (
        <div className="container p-8 fade-in">

            {user.pendingVerification && (
                <div className={`mb-8 p-4 rounded-xl flex items-center justify-between border ${user.pendingVerification.docStatus === 'awaiting_upload'
                        ? 'border-emerald-500/50 bg-emerald-500/10'
                        : user.pendingVerification.docStatus === 'rejected'
                            ? 'border-red-500/50 bg-red-500/10'
                            : 'border-blue-500/50 bg-blue-500/10'
                    }`}>
                    <div>
                        <h4 className="font-bold flex gap-2 items-center text-lg">
                            <Trophy className="text-yellow-400" />
                            Match {user.pendingVerification.matchLevel} Winner!
                        </h4>
                        <p className="text-slate-300 text-sm mt-1">
                            {user.pendingVerification.docStatus === 'awaiting_upload' && `You have won $${parseFloat(user.pendingVerification.amount).toFixed(2)}. Please upload a screenshot of your official golf club app to verify.`}
                            {user.pendingVerification.docStatus === 'pending_admin_review' && `Your uploaded proof is currently under review by an Admin.`}
                            {user.pendingVerification.docStatus === 'rejected' && `Your proof was rejected. Please contact support or re-upload.`}
                        </p>
                    </div>
                    {(user.pendingVerification.docStatus === 'awaiting_upload' || user.pendingVerification.docStatus === 'rejected') && (
                        <button onClick={handleUploadProof} className="btn-primary flex items-center gap-2 shadow-lg shadow-emerald-500/20">
                            <UploadCloud size={18} /> Upload Proof
                        </button>
                    )}
                </div>
            )}

            {/* ── Header ─────────────────────────────────────── */}
            <div className="db-header flex justify-between items-center mb-8">
                <div>
                    <h1 className="db-greeting">
                        Welcome, <span className="text-gradient">{user.name}</span>
                    </h1>
                    <p className="text-muted db-subtitle">Impact Dashboard &amp; Performance Insights</p>
                </div>
                <div className="text-right">
                    <div className="badge badge-primary db-plan-badge">{user.subscription.plan.toUpperCase()}</div>
                    <p className="text-sm text-muted" style={{ marginTop: '0.4rem' }}>
                        Renews: {user.subscription.renewalDate}
                    </p>
                </div>
            </div>

            {/* ── Stat Cards ─────────────────────────────────── */}
            <div className="grid grid-cols-3 gap-6 mb-8 delay-100">

                <div className="glass-card db-stat-card relative overflow-hidden">
                    <Heart className="db-stat-bg-icon" size={60} />
                    <p className="db-stat-label">Your Impact</p>
                    <div className="db-stat-value text-gradient">{user.charityPercentage}%</div>
                    <p className="text-sm text-muted">
                        {myCharity ? `Supporting ${myCharity.name}` : 'Charity Not Setup'}
                    </p>
                </div>

                <div className="glass-card db-stat-card relative overflow-hidden">
                    <DollarSign className="db-stat-bg-icon" size={60} />
                    <p className="db-stat-label">Total Winnings</p>
                    <div className="db-stat-value text-gradient">${user.winnings || 0}</div>
                    <p className="text-sm text-muted">Prize winnings to date</p>
                </div>

                <div className="glass-card db-stat-card relative overflow-hidden">
                    <Activity className="db-stat-bg-icon" size={60} />
                    <p className="db-stat-label">Current Target</p>
                    <div className="db-stat-value text-gradient">{scores.length}/5</div>
                    <p className="text-sm text-muted">Scores logged for next draw</p>
                </div>

            </div>

            {/* ── Main Grid ──────────────────────────────────── */}
            <div className="grid grid-cols-2 gap-6 delay-200">

                {/* Score Logger */}
                <div className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
                    <h3 className="db-card-title flex items-center gap-2">
                        <Trophy size={20} className="text-primary" /> Enter Stableford Score
                    </h3>
                    <p className="text-muted text-sm db-card-desc">
                        Enter scores between 1 and 45. The platform maintains a rolling
                        window of your most recent 5 scores.
                    </p>

                    <form className="db-score-form" onSubmit={handleAddScore}>
                        <input
                            type="number"
                            className="form-input"
                            min="1"
                            max="45"
                            placeholder="E.g., 36"
                            value={scoreInput}
                            onChange={e => setScoreInput(e.target.value)}
                            required
                        />
                        <button className="btn-primary" type="submit">Log Score</button>
                    </form>

                    <div className="db-scores-list">
                        {scores.length === 0
                            ? <p className="text-center text-muted db-empty">No scores recorded. Start tracking!</p>
                            : scores.map((s, idx) => (
                                <div key={s.id} className="db-score-row">
                                    <span className="badge badge-primary">Recent {idx + 1}</span>
                                    <span className="db-score-pts">{s.score} pts</span>
                                    <span className="text-sm text-muted flex items-center gap-2">
                                        <CalendarDays size={13} /> {s.date}
                                    </span>
                                </div>
                            ))
                        }
                    </div>
                </div>

                {/* Intelligence Panel */}
                <div className="glass-card db-intel flex flex-col items-center justify-center text-center">
                    <div className="db-intel-icon">
                        <Activity size={40} className="text-primary" />
                    </div>
                    <h3 className="db-intel-title">Monthly Intelligence</h3>
                    <p className="text-muted db-intel-pool">
                        Prize Pool Estimate:{' '}
                        <strong style={{ color: 'var(--success)' }}>$15,400</strong>
                    </p>

                    {scores.length === 5 ? (
                        <div className="badge badge-success db-status-badge">
                            ✓ Fully Qualified — Good Luck
                        </div>
                    ) : (
                        <div className="badge badge-warning db-status-badge">
                            Pending: {5 - scores.length} score{5 - scores.length !== 1 ? 's' : ''} required
                        </div>
                    )}

                    {/* SCORE CHART BONUS PRD */}
                    {scores.length > 1 && (
                        <div className="mt-8 w-full h-40">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={[...scores].reverse()}>
                                    <XAxis dataKey="date" hide />
                                    <YAxis domain={['dataMin - 5', 'dataMax + 5']} hide />
                                    <Tooltip contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: 'none', borderRadius: '8px' }} />
                                    <Line type="monotone" dataKey="score" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981' }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}