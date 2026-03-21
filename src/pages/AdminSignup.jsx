import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { api } from '../lib/api';

export default function AdminSignup({ onLogin, user }) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [adminKey, setAdminKey] = useState('');
    const [error, setError] = useState('');

    const handleSignup = async (e) => {
        e.preventDefault();

        // Mock security layer to prevent random users from generating admin credentials
        if (adminKey !== 'heroes') {
            setError('Invalid Organization Access Key.');
            return;
        }

        const res = await api.registerAdmin(name, email, password);
        if (res.success) {
            onLogin(res.user);
        } else {
            setError(res.error);
        }
    };

    if (user) {
        return <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} />;
    }

    return (
        <div className="auth-page fade-in">
            <form className="auth-card glass-card" onSubmit={handleSignup}>

                <div className="auth-logo">⛳ ImpactGolf</div>

                <div className="auth-header">
                    <h2 className="auth-title">Admin Integration</h2>
                    <p className="auth-sub text-muted">
                        Register a new organizational administrator account.
                    </p>
                </div>

                {error && (
                    <div className="auth-error">
                        {error}
                    </div>
                )}

                <div className="form-group">
                    <label className="form-label">Admin Full Name</label>
                    <input
                        type="text"
                        className="form-input"
                        placeholder="Organization Lead"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Organizational Email</label>
                    <input
                        type="email"
                        className="form-input"
                        placeholder="admin@heroes.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Secure Access Key</label>
                    <input
                        type="password"
                        className="form-input"
                        placeholder="Hint: 'heroes'"
                        value={adminKey}
                        onChange={(e) => setAdminKey(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Password</label>
                    <input
                        type="password"
                        className="form-input"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength="6"
                    />
                </div>

                <button type="submit" className="btn-primary w-full auth-btn mt-4">
                    Initialize Admin Profile
                </button>

                <p className="auth-footer text-muted">
                    Returning administrator?{' '}
                    <Link to="/login" className="auth-link">Log In</Link>
                </p>

                <p className="text-center text-xs mt-4 text-emerald-500 font-bold uppercase tracking-wider">
                    <Link to="/signup" className="hover:text-emerald-400">Looking for normal player registration?</Link>
                </p>

            </form>
        </div>
    );
}
