import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { Users, LayoutDashboard, Target, Settings, DollarSign, Activity } from 'lucide-react';
import { api } from '../lib/api';

export default function AdminDashboard({ user }) {
    const [users, setUsers] = useState([]);
    const [draws, setDraws] = useState([]);
    const [logic, setLogic] = useState('random');
    const [activeTab, setActiveTab] = useState('overview');
    const [charities, setCharities] = useState([]);

    useEffect(() => {
        const fetchA = async () => {
            setUsers(await api.getAllUsers());
            setDraws(await api.getDraws());
            setCharities(await api.getCharities());
        }
        fetchA()
    }, []);

    if (!user || user.role !== 'admin') return <Navigate to="/login" />;

    const executeDraw = async () => {
        const newDraw = await api.runDraw(logic);
        setDraws([newDraw, ...draws]);
        alert('Draw Executed Successfully. Simulation results updated.');
    };

    const poolTotal = draws.reduce((acc, curr) => acc + curr.pool, 0) || 50000;
    const activeSubs = users.filter(u => u.subscription?.status === 'active').length;

    const tabs = [
        { id: 'overview', label: 'Overview', Icon: LayoutDashboard },
        { id: 'engine', label: 'Draw Engine', Icon: Settings },
        { id: 'charities', label: 'Charities', Icon: Target },
        { id: 'users', label: 'Subscribers', Icon: Users },
    ];

    return (
        <div className="container p-8 fade-in admin-wrap">

            {/* ── Sidebar ─────────────────────────────────────── */}
            <aside className="glass-card admin-sidebar">
                <h3 className="admin-sidebar-title">Admin Center</h3>
                {tabs.map(({ id, label, Icon }) => (
                    <button
                        key={id}
                        className={`btn-ghost admin-tab-btn ${activeTab === id ? 'admin-tab-active' : ''}`}
                        onClick={() => setActiveTab(id)}
                    >
                        <Icon size={17} /> {label}
                    </button>
                ))}
            </aside>

            {/* ── Main ────────────────────────────────────────── */}
            <div className="admin-main flex-1">

                {/* Overview */}
                {activeTab === 'overview' && (
                    <div className="fade-in">
                        <h2 className="admin-page-title">
                            System <span className="text-gradient">Overview</span>
                        </h2>

                        <div className="grid grid-cols-3 gap-6 mb-8">

                            <div className="glass-card admin-stat-card">
                                <Users size={22} className="text-primary admin-stat-icon" />
                                <p className="admin-stat-label">Subscribers</p>
                                <div className="admin-stat-value">{users.length}</div>
                                <div className="badge badge-success">{activeSubs} Active Plans</div>
                            </div>

                            <div className="glass-card admin-stat-card">
                                <DollarSign size={22} className="text-primary admin-stat-icon" />
                                <p className="admin-stat-label">Prize Pool Value</p>
                                <div className="admin-stat-value">${poolTotal.toLocaleString()}</div>
                                <div className="badge badge-success">All Draws Funded</div>
                            </div>

                            <div className="glass-card admin-stat-card">
                                <Activity size={22} className="text-primary admin-stat-icon" />
                                <p className="admin-stat-label">Executed Draws</p>
                                <div className="admin-stat-value">{draws.length}</div>
                                <p className="text-sm text-muted" style={{ marginTop: '0.3rem' }}>Automated Process Active</p>
                            </div>

                        </div>

                        <div className="glass-card">
                            <h3 className="admin-section-title">Pending User Verifications</h3>

                            {users.filter(u => u.pendingVerification?.docStatus === 'pending_admin_review').length === 0 ? (
                                <p className="text-muted text-sm" style={{ padding: '1.5rem 0' }}>
                                    No pending screenshot / proof verifications currently queued.
                                </p>
                            ) : (
                                <div className="mt-4 space-y-4">
                                    {users.filter(u => u.pendingVerification?.docStatus === 'pending_admin_review').map(u => (
                                        <div key={u.id} className="p-4 rounded-lg bg-slate-800/50 border border-slate-700 flex justify-between items-center">
                                            <div>
                                                <h4 className="font-medium text-emerald-400">{u.email}</h4>
                                                <p className="text-sm text-slate-300">
                                                    Claiming: ${parseFloat(u.pendingVerification.amount).toFixed(2)} (Match {u.pendingVerification.matchLevel})
                                                </p>
                                                <a href="#" className="text-xs text-blue-400 hover:underline">View Uploaded Image</a>
                                            </div>
                                            <div className="flex gap-2">
                                                <button onClick={async () => {
                                                    const updated = await api.verifyWinner(u.id, true);
                                                    setUsers(updated);
                                                }} className="btn-primary text-sm py-1 px-3">Approve Payout</button>
                                                <button onClick={async () => {
                                                    const updated = await api.verifyWinner(u.id, false);
                                                    setUsers(updated);
                                                }} className="btn-outline border-red-500 text-red-500 hover:bg-red-500/10 text-sm py-1 px-3">Reject</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Draw Engine */}
                {activeTab === 'engine' && (
                    <div className="fade-in">
                        <h2 className="admin-page-title">
                            The <span className="text-gradient">Draw Engine</span>
                        </h2>

                        <div className="grid grid-cols-2 gap-6">

                            <div className="glass-card">
                                <h3 className="admin-section-title">Engine Configuration</h3>

                                <div className="form-group">
                                    <label className="form-label">Active Algorithm &amp; Logic</label>
                                    <select
                                        className="form-select"
                                        value={logic}
                                        onChange={e => setLogic(e.target.value)}
                                    >
                                        <option value="random">Pure Random Generation</option>
                                        <option value="algorithmic">Algorithmic Distribution (Frequency Bias)</option>
                                    </select>
                                </div>

                                <div className="admin-warn-box badge badge-warning">
                                    Warning: Algorithmic bias will favour numbers logged less
                                    frequently by global subscribers.
                                </div>

                                <button
                                    className="btn-primary admin-draw-btn"
                                    onClick={executeDraw}
                                >
                                    Simulate &amp; Execute Draw
                                </button>
                            </div>

                            <div className="glass-card">
                                <h3 className="admin-section-title">Execution History</h3>
                                <div className="table-container">
                                    <table>
                                        <thead>
                                            <tr>
                                                <th>Month</th>
                                                <th>Pool</th>
                                                <th>Winners</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {draws.map(d => (
                                                <tr key={d.id}>
                                                    <td>{d.month}</td>
                                                    <td style={{ color: 'var(--success)' }}>${d.pool.toLocaleString()}</td>
                                                    <td><span className="badge badge-primary">{d.winners} Accounts</span></td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                        </div>
                    </div>
                )}

                {/* Subscribers */}
                {activeTab === 'users' && (
                    <div className="glass-card fade-in">
                        <h2 className="admin-page-title" style={{ marginBottom: '1.5rem' }}>
                            Subscriber Directory
                        </h2>
                        <div className="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Plan Status</th>
                                        <th>Charity Allocation</th>
                                        <th>Scores Logged</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map(u => (
                                        <tr key={u.id}>
                                            <td>{u.name}</td>
                                            <td className="text-muted">{u.email}</td>
                                            <td>
                                                {u.subscription?.status === 'active'
                                                    ? <span className="badge badge-success">{u.subscription.plan}</span>
                                                    : <span className="badge badge-warning">Inactive</span>
                                                }
                                            </td>
                                            <td>
                                                {charities.find(c => c.id === u.charityId)?.name || 'None'}{' '}
                                                ({u.charityPercentage || 0}%)
                                            </td>
                                            <td>{u.scores?.length || 0}/5</td>
                                            <td>
                                                <button onClick={() => alert('Scores Editor Implementation ready for Vercel/Supabase mapping!')} className="btn-ghost text-xs text-blue-400 p-1">Edit User</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Charities */}
                {activeTab === 'charities' && (
                    <div className="glass-card fade-in">
                        <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
                            <h2 className="admin-page-title" style={{ marginBottom: 0 }}>Foundation Directory</h2>
                            <button onClick={() => {
                                const name = prompt("Enter new charity name:");
                                if (name) {
                                    api.addCharity({
                                        name,
                                        description: "Admin added charity mock",
                                        longDescription: "Added through the system dashboard",
                                        category: "General",
                                        impact: "Pending",
                                        image: "https://images.unsplash.com/photo-1593111774240-d5def4078832?auto=format&fit=crop&q=80&w=800"
                                    }).then(() => api.getCharities()).then(c => setCharities(c));
                                }
                            }} className="btn-outline" style={{ fontSize: '0.82rem', padding: '0.5rem 1rem' }}>
                                Add Organisation
                            </button>
                        </div>

                        <div className="admin-charity-list">
                            {charities.map(c => (
                                <div key={c.id} className="admin-charity-row flex justify-between items-center bg-slate-800/20 p-4 rounded-xl mb-3 border border-slate-700/50 hover:border-emerald-500/30 transition-all">
                                    <div>
                                        <h4 className="font-bold text-slate-100">{c.name}</h4>
                                        <p className="text-sm text-slate-400 mt-1">{c.description}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button className="btn-ghost text-emerald-400 hover:bg-emerald-400/10 text-xs px-3 py-1">Edit</button>
                                        <button onClick={async () => {
                                            if (confirm(`Delete ${c.name}?`)) {
                                                await api.deleteCharity(c.id);
                                                setCharities(await api.getCharities());
                                            }
                                        }} className="btn-outline border-red-500 text-red-500 hover:bg-red-500/10 text-xs px-3 py-1">Remove</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}