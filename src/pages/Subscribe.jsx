import { useState, useEffect } from 'react';
import { Target, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api';

export default function Subscribe({ user, setUser }) {
    const [plan, setPlan] = useState('monthly');
    const [charity, setCharity] = useState(localStorage.getItem('selectedCharityId') || '');
    const [percentage, setPercentage] = useState(10);
    const [availableCharities, setAvailableCharities] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCharities = async () => {
            setAvailableCharities(await api.getCharities());
        };
        fetchCharities();
        if (user && user.subscription?.status === 'active') {
            navigate('/dashboard');
        }
    }, [user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!user) {
            alert('Please login first to subscribe (Mock validation)');
            navigate('/login');
            return;
        }
        const updatedUser = await api.subscribe(user.id, plan);
        await api.updateCharitySettings(user.id, charity, percentage);
        setUser(updatedUser);
        navigate('/dashboard');
    };

    return (
        <div className="container p-8 fade-in delay-100">

            {/* ── Header ─────────────────────────────────────── */}
            <div className="text-center sub-header">
                <span className="sub-eyebrow">Membership</span>
                <h2 className="sub-title">
                    Choose Your <span className="text-gradient">Impact Path</span>
                </h2>
                <p className="text-muted sub-subtitle">
                    Join the club. Track your progress, win prizes, fund the future.
                </p>
            </div>

            {/* ── Plan Cards ─────────────────────────────────── */}
            <div className="grid grid-cols-2 gap-6 sub-plans">

                <div
                    className={`glass-card sub-plan-card cursor-pointer ${plan === 'monthly' ? 'sub-plan-selected' : ''}`}
                    onClick={() => setPlan('monthly')}
                >
                    <p className="sub-plan-name">Monthly</p>
                    <div className="sub-plan-price">
                        $29<span className="sub-plan-freq">/mo</span>
                    </div>
                    <ul className="sub-plan-features">
                        <li><CheckCircle size={15} /> 4 Draws per Month</li>
                        <li><CheckCircle size={15} /> Up to 10% Charity match</li>
                        <li><CheckCircle size={15} /> Basic Analytics</li>
                    </ul>
                </div>

                <div
                    className={`glass-card sub-plan-card cursor-pointer relative ${plan === 'yearly' ? 'sub-plan-selected' : ''}`}
                    onClick={() => setPlan('yearly')}
                >
                    <div className="sub-save-badge">SAVE 20%</div>
                    <p className="sub-plan-name">Annual</p>
                    <div className="sub-plan-price">
                        $279<span className="sub-plan-freq">/yr</span>
                    </div>
                    <ul className="sub-plan-features">
                        <li><CheckCircle size={15} /> 48 Draws per Year</li>
                        <li><CheckCircle size={15} /> Custom Charity Allocation up to 50%</li>
                        <li><CheckCircle size={15} /> Advanced Draw Simulation</li>
                    </ul>
                </div>

            </div>

            {/* ── Checkout ────────────────────────────────────── */}
            <form className="glass-card sub-checkout fade-in delay-200" onSubmit={handleSubmit}>
                <h3 className="sub-checkout-title flex items-center gap-2">
                    <Target size={20} className="text-primary" /> Checkout Details
                </h3>

                <div className="grid grid-cols-2 gap-6 mb-6">

                    <div className="form-group">
                        <label className="form-label">Supported Charity</label>
                        <select
                            className="form-select"
                            value={charity}
                            onChange={(e) => setCharity(e.target.value)}
                            required
                        >
                            <option value="" disabled>Select a charity...</option>
                            {availableCharities.map(c => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Pledge Percentage — {percentage}%</label>
                        <input
                            type="range"
                            className="sub-range"
                            min="10"
                            max="100"
                            value={percentage}
                            onChange={(e) => setPercentage(e.target.value)}
                        />
                        <div className="sub-range-labels text-muted">
                            <span>Min 10%</span><span>Max 100%</span>
                        </div>
                    </div>

                </div>

                <button type="submit" className="btn-primary sub-submit-btn">
                    Complete Subscription to Impact
                </button>
            </form>

        </div>
    );
}