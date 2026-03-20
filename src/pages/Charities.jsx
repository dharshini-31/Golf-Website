import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import CharityCard from '../components/CharityCard';
import SearchBar from '../components/SearchBar';
import Filter from '../components/Filter';
import LoadingSkeleton from '../components/LoadingSkeleton';

export default function Charities() {
    const navigate = useNavigate();
    const [charities, setCharities] = useState([]);
    const [loading, setLoading] = useState(true);

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedCharityId, setSelectedCharityId] = useState(localStorage.getItem('selectedCharityId') || null);

    useEffect(() => {
        // Mock loading state to show off the skeleton
        const load = setTimeout(() => {
            setCharities(api.getCharities());
            setLoading(false);
        }, 800);
        return () => clearTimeout(load);
    }, []);

    const handleSelectCharity = (id) => {
        setSelectedCharityId(id);
        localStorage.setItem('selectedCharityId', id);

        // Optional subtle delay for UX feel before redirect
        setTimeout(() => {
            navigate('/subscribe');
        }, 300);
    };

    // Calculate dynamic categories from data
    const categories = [...new Set(charities.map(c => c.category).filter(Boolean))];

    // Filter Logic
    const filteredCharities = charities.filter(c => {
        const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || c.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    return (
        <div style={{ backgroundColor: '#0f172a', minHeight: '100vh', padding: '3rem 1.5rem', overflowX: 'hidden' }}>
            <div className="container mx-auto fade-in">

                <div className="text-center mb-12">
                    <h1 className="text-5xl md:text-6xl font-extrabold mb-4" style={{
                        background: 'linear-gradient(to right, #ffffff, #94a3b8)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        fontFamily: 'Montserrat, sans-serif'
                    }}>
                        Our Charity Partners
                    </h1>
                    <p className="text-lg md:text-xl max-w-2xl mx-auto" style={{ color: '#94a3b8' }}>
                        Every swing makes an impact. Select a foundation below to direct a portion of your membership tier directly to your chosen cause.
                    </p>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50 backdrop-blur-md">
                    <SearchBar value={searchQuery} onChange={setSearchQuery} />
                    <Filter
                        categories={categories}
                        selectedCategory={selectedCategory}
                        onSelectCategory={setSelectedCategory}
                    />
                </div>

                {loading ? (
                    <LoadingSkeleton />
                ) : filteredCharities.length === 0 ? (
                    <div className="text-center py-20 px-4 rounded-2xl" style={{ background: 'rgba(30, 41, 59, 0.4)', border: '1px dashed rgba(255,255,255,0.1)' }}>
                        <div className="text-slate-500 mb-4 scale-150 inline-block">⛳</div>
                        <h3 className="text-2xl font-bold text-white mb-2">No charities found</h3>
                        <p className="text-slate-400">Try adjusting your search terms or category filter to discover our partners.</p>
                        <button
                            onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                            className="mt-6 px-6 py-2 rounded-lg bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 transition-colors"
                        >
                            Clear Filters
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredCharities.map(charity => (
                            <CharityCard
                                key={charity.id}
                                charity={charity}
                                isSelected={selectedCharityId === charity.id}
                                onSelect={handleSelectCharity}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}