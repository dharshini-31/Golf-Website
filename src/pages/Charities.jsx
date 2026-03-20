import { useState, useEffect } from 'react';
import { Heart, Calendar, ArrowRight } from 'lucide-react';
import { api } from '../lib/api';

export default function Charities() {
    const [charities, setCharities] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        setCharities(api.getCharities());
    }, []);

    const filtered = charities.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <div className="container p-8 fade-in">
            <div className="text-center mb-12">
                <h1 className="text-4xl mb-4">Our <span className="text-gradient">Partners</span></h1>
                <p className="text-xl text-muted">Discover the incredible organizations supported by ImpactGolf.</p>
            </div>

            <div className="mb-8" style={{ maxWidth: 500, margin: '0 auto 3rem auto' }}>
                <input
                    type="text"
                    className="form-input"
                    placeholder="Search charities..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="grid grid-cols-2 gap-8 delay-200 fade-in">
                {filtered.map(charity => (
                    <div key={charity.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                        <div className="flex items-center gap-4 mb-4">
                            <div style={{ background: 'var(--primary-glow)', padding: '1rem', borderRadius: '50%' }}>
                                <Heart className="text-primary" />
                            </div>
                            <h3 className="text-2xl">{charity.name}</h3>
                        </div>

                        <p className="text-muted flex-1 mb-6">{charity.description}</p>

                        {charity.event && (
                            <div className="flex items-center gap-2 mb-4 badge badge-success" style={{ alignSelf: 'flex-start' }}>
                                <Calendar size={14} /> Upcoming: {charity.event}
                            </div>
                        )}

                        <button className="btn-outline" style={{ alignSelf: 'flex-start', border: '1px solid var(--primary)', color: 'var(--primary)' }}>
                            Support this Cause <ArrowRight size={16} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
