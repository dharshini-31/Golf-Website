import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { api } from '../lib/api';

export default function Signup({ onLogin, user }) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSignup = async (e) => {
        e.preventDefault();
        const res = await api.registerUser(name, email, password);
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
                    <h2 className="auth-title">Join ImpactGolf</h2>
                    <p className="auth-sub text-muted">
                        Create an account to track scores and win.
                    </p>
                </div>

                {error && (
                    <div className="auth-error">
                        {error}
                    </div>
                )}

                <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input
                        type="text"
                        className="form-input"
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input
                        type="email"
                        className="form-input"
                        placeholder="user@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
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

                <p className="auth-terms text-muted">
                    By creating an account you agree to our Terms of Service and Privacy Policy.
                </p>

                <button type="submit" className="btn-primary w-full auth-btn">
                    Create Player Account
                </button>

                <p className="auth-footer text-muted">
                    Already an ImpactGolf member?{' '}
                    <Link to="/login" className="auth-link">Log In</Link>
                </p>

                <p className="text-center text-xs mt-4 text-emerald-500 font-bold uppercase tracking-wider">
                    <Link to="/admin-signup" className="hover:text-emerald-400">Register an Organization?</Link>
                </p>

            </form>
        </div>
    );
}