import { useState, useEffect } from 'react';
import { Target, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api';

export default function Subscribe({ user, setUser }) {
    const [plan, setPlan] = useState('monthly');
    const [charity, setCharity] = useState('');
    const [percentage, setPercentage] = useState(10);
    const [availableCharities, setAvailableCharities] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        setAvailableCharities(api.getCharities());
        if (user && user.subscription?.status === 'active') {
            navigate('/dashboard');
        }
    }, [user, navigate]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!user) {
            alert("Please login first to subscribe (Mock validation)");
            navigate('/login');
            return;
        }

        // Process subscription
        const updatedUser = api.subscribe(user.id, plan);
        api.updateCharitySettings(user.id, charity, percentage);
        setUser(updatedUser);
        navigate('/dashboard');
    };

    return (
        <div className="container p-8 fade-in delay-100">
            <div className="text-center mb-10">
                <h2 className="text-4xl">Choose Your <span className="text-gradient">Impact Path</span></h2>
                <p className="text-muted text-lg mt-4">Join the club. Track your progress, win prizes, fund the future.</p>
            </div>

            <div className="grid grid-cols-2 gap-8 mb-10 mx-auto" style={{ maxWidth: '800px' }}>
                <div
                    className={`glass-card text-center cursor-pointer transition ${plan === 'monthly' ? 'border-primary' : ''}`}
                    style={plan === 'monthly' ? { borderColor: 'var(--primary)', boxShadow: '0 0 20px var(--primary-glow)' } : {}}
                    onClick={() => setPlan('monthly')}
                >
                    <h3 className="text-2xl mb-2">Monthly</h3>
                    <h4 className="text-4xl text-gradient mb-6">$29<span className="text-sm text-muted">/mo</span></h4>
                    <ul className="text-left text-muted space-y-2 mb-6" style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <li className="flex gap-2 items-center"><CheckCircle size={16} className="text-primary" style={{ color: 'var(--primary)' }} /> 4 Draws per Month</li>
                        <li className="flex gap-2 items-center"><CheckCircle size={16} className="text-primary" style={{ color: 'var(--primary)' }} /> Up to 10% Charity match</li>
                        <li className="flex gap-2 items-center"><CheckCircle size={16} className="text-primary" style={{ color: 'var(--primary)' }} /> Basic Analytics</li>
                    </ul>
                </div>

                <div
                    className={`glass-card text-center cursor-pointer transition ${plan === 'yearly' ? 'border-primary' : ''}`}
                    style={plan === 'yearly' ? { borderColor: 'var(--primary)', boxShadow: '0 0 20px var(--primary-glow)' } : {}}
                    onClick={() => setPlan('yearly')}
                >
                    <div className="badge badge-warning" style={{ position: 'absolute', top: '-12px', right: '24px' }}>SAVE 20%</div>
                    <h3 className="text-2xl mb-2">Annual</h3>
                    <h4 className="text-4xl text-gradient mb-6">$279<span className="text-sm text-muted">/yr</span></h4>
                    <ul className="text-left text-muted space-y-2 mb-6" style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <li className="flex gap-2 items-center"><CheckCircle size={16} className="text-primary" style={{ color: 'var(--primary)' }} /> 48 Draws per Year</li>
                        <li className="flex gap-2 items-center"><CheckCircle size={16} className="text-primary" style={{ color: 'var(--primary)' }} /> Custom Charity Allocation up to 50%</li>
                        <li className="flex gap-2 items-center"><CheckCircle size={16} className="text-primary" style={{ color: 'var(--primary)' }} /> Advanced Draw Simulation</li>
                    </ul>
                </div>
            </div>

            <form className="glass-card mx-auto fade-in delay-200" style={{ maxWidth: '800px', background: 'rgba(255,255,255,0.02)' }} onSubmit={handleSubmit}>
                <h3 className="text-2xl mb-6 flex items-center gap-2"><Target className="text-primary" style={{ color: 'var(--primary)' }} /> Checkout Details</h3>

                <div className="grid grid-cols-2 gap-6 mb-6">
                    <div className="form-group">
                        <label className="form-label">Supported Charity</label>
                        <select className="form-select" value={charity} onChange={(e) => setCharity(e.target.value)} required>
                            <option value="" disabled>Select a charity...</option>
                            {availableCharities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Pledge Percentage ({percentage}%)</label>
                        <input
                            type="range"
                            min="10"
                            max="100"
                            value={percentage}
                            onChange={(e) => setPercentage(e.target.value)}
                            style={{ width: '100%', margin: '1rem 0' }}
                        />
                        <p className="text-xs text-muted text-right">Min 10% Required</p>
                    </div>
                </div>

                <button type="submit" className="btn-primary w-full" style={{ width: '100%', padding: '1rem' }}>
                    Complete Subscription to Impact
                </button>
            </form>
        </div>
    );
}
