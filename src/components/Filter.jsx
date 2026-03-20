export default function Filter({ categories, selectedCategory, onSelectCategory }) {
    return (
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none" style={{ WebkitOverflowScrolling: 'touch' }}>
            <button
                onClick={() => onSelectCategory('All')}
                className={`px-5 py-2 rounded-full whitespace-nowrap font-medium text-sm transition-all duration-300 ${selectedCategory === 'All'
                        ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                        : 'text-slate-300 hover:text-white hover:bg-white/10'
                    }`}
                style={{
                    border: selectedCategory === 'All' ? '1px solid transparent' : '1px solid rgba(255,255,255,0.1)',
                    background: selectedCategory === 'All' ? 'linear-gradient(135deg, #059669 0%, #10b981 100%)' : 'rgba(15, 23, 42, 0.4)'
                }}
            >
                All Categories
            </button>

            {categories.map(cat => (
                <button
                    key={cat}
                    onClick={() => onSelectCategory(cat)}
                    className={`px-5 py-2 rounded-full whitespace-nowrap font-medium text-sm transition-all duration-300 ${selectedCategory === cat
                            ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                            : 'text-slate-300 hover:text-white hover:bg-white/10'
                        }`}
                    style={{
                        border: selectedCategory === cat ? '1px solid transparent' : '1px solid rgba(255,255,255,0.1)',
                        background: selectedCategory === cat ? 'linear-gradient(135deg, #059669 0%, #10b981 100%)' : 'rgba(15, 23, 42, 0.4)'
                    }}
                >
                    {cat}
                </button>
            ))}
        </div>
    );
}
