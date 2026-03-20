import { Link } from 'react-router-dom';
import { Target, Search, User, LogOut } from 'lucide-react';

export default function Navbar({ user, onLogout }) {
    return (
        <nav className="navbar">
            <div className="container nav-container">
                <Link to="/" className="nav-brand">
                    <Target className="nav-brand-icon" size={28} />
                    Impact<span className="text-gradient">Golf</span>
                </Link>
                <div className="nav-links">
                    <Link to="/" className="nav-link">Home</Link>
                    <Link to="/charities" className="nav-link">Charities</Link>

                    {user ? (
                        <>
                            {user.role === 'admin' ? (
                                <Link to="/admin" className="nav-link">Admin</Link>
                            ) : (
                                <Link to="/dashboard" className="nav-link">Dashboard</Link>
                            )}
                            <button className="btn-ghost" onClick={onLogout}>
                                <LogOut size={18} /> Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="nav-link">Log In</Link>
                            <Link to="/signup" className="nav-link">Sign Up</Link>
                            <Link to="/subscribe" className="btn-primary">Subscribe Now</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
