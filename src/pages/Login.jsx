import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { api } from '../lib/api';

export default function Login({ onLogin, user }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        const res = await api.login(email, password);
        if (res.success) {
            onLogin(res.user);
        } else {
            setError(res.error);
        }
    };

    // Prevent rendering form if logged in
    if (user) {
        return <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} />;
    }

    return (
        <div className="auth-page fade-in">
            <form className="auth-card glass-card" onSubmit={handleLogin}>

                <div className="auth-logo">⛳ ImpactGolf</div>

                <div className="auth-header">
                    <h2 className="auth-title">Welcome Back</h2>
                    <p className="auth-sub text-muted">
                        Enter your credentials to access your dashboard.
                    </p>
                </div>

                {error && (
                    <div className="auth-error">
                        {error}
                    </div>
                )}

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
                    />
                </div>

                <button type="submit" className="btn-primary w-full auth-btn">
                    Log In Securely
                </button>

                <p className="auth-footer text-muted">
                    Need an account?{' '}
                    <Link to="/signup" className="auth-link">Sign Up</Link>
                </p>

            </form>
        </div>
    );
}