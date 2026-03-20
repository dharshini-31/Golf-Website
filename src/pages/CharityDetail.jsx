import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../lib/api';

export default function CharityDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [charity, setCharity] = useState(null);

    useEffect(() => {
        // In a real app, you'd fetch by ID via an API.
        const fetched = api.getCharities().find(c => c.id === id);
        if (fetched) setCharity(fetched);
    }, [id]);

    const handleSelect = () => {
        localStorage.setItem('selectedCharityId', id);
        navigate('/subscribe');
    };

    if (!charity) return (
        <div className="min-h-screen flex items-center justify-center bg-slate-900 text-slate-300">
            Loading Charity Details...
        </div>
    );

    return (
        <div style={{ backgroundColor: '#0f172a', minHeight: '100vh', color: '#f8fafc' }} className="fade-in pt-10 pb-20">
            <div className="max-w-5xl mx-auto px-6">

                <Link to="/charities" className="inline-flex items-center text-emerald-400 hover:text-emerald-300 transition-colors mb-8 font-medium">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                    Back to Charities
                </Link>

                {/* Hero Section */}
                <div
                    className="rounded-3xl overflow-hidden relative mb-12 shadow-2xl"
                    style={{ border: '1px solid rgba(255,255,255,0.1)' }}
                >
                    <img
                        src={charity.image}
                        alt={charity.name}
                        className="w-full h-[400px] object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 directly to-transparent flex flex-col justify-end p-8 md:p-12">
                        <div className="flex gap-4 items-center mb-4">
                            <span className="bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                                {charity.category}
                            </span>
                            <span className="text-emerald-300 font-semibold text-sm">
                                {charity.impact}
                            </span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                            {charity.name}
                        </h1>
                    </div>
                </div>

                {/* Content Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

                    <div className="md:col-span-2 space-y-8">
                        <div className="p-8 rounded-2xl glass-card border border-white/10" style={{ background: 'rgba(30, 41, 59, 0.4)', backdropFilter: 'blur(12px)' }}>
                            <h2 className="text-2xl font-bold mb-4 font-headings text-emerald-400">Our Mission</h2>
                            <p className="text-lg leading-relaxed text-slate-300">
                                {charity.longDescription}
                            </p>
                        </div>

                        <div className="p-8 rounded-2xl glass-card border border-white/10" style={{ background: 'rgba(30, 41, 59, 0.4)', backdropFilter: 'blur(12px)' }}>
                            <h2 className="text-2xl font-bold mb-4 font-headings text-emerald-400">Overview</h2>
                            <p className="text-lg leading-relaxed text-slate-300 mb-6 font-medium border-l-4 border-emerald-500 pl-4">
                                {charity.description}
                            </p>

                            <h3 className="text-xl font-bold mb-4 mt-8">Recent & Upcoming Events</h3>
                            {charity.events && charity.events.length > 0 ? (
                                <ul className="space-y-3">
                                    {charity.events.map((evt, idx) => (
                                        <li key={idx} className="flex items-center text-slate-300">
                                            <span className="w-2 h-2 rounded-full bg-emerald-500 mr-3"></span> {evt}
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-slate-400 italic">No events mapped to this charity.</p>
                            )}
                        </div>
                    </div>

                    <div className="space-y-8">
                        <div className="sticky top-24 p-8 rounded-2xl border border-emerald-500/30" style={{ background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(15, 23, 42, 0.8) 100%)', backdropFilter: 'blur(12px)' }}>
                            <h3 className="text-xl font-bold mb-4 text-white">Drive Real Change</h3>
                            <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                                By selecting this charity during your checkout or subscription settings, ImpactGolf will allocate a direct percentage of your plan fees directly to their initiatives. Nothing extra comes out of your pocket.
                            </p>
                            <div className="mb-6 border-t border-b border-white/10 py-4">
                                <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">Total Platform Impact</p>
                                <p className="text-lg font-bold text-emerald-400">{charity.impact}</p>
                            </div>
                            <button
                                onClick={handleSelect}
                                className="w-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-4 rounded-xl shadow-lg shadow-emerald-500/30 transition-all font-headings uppercase tracking-wider scale-[1.01] hover:scale-105"
                            >
                                Select This Charity
                            </button>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
}
