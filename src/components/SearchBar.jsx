export default function SearchBar({ value, onChange }) {
    return (
        <div className="relative w-full max-w-sm mb-4 md:mb-0">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-emerald-400">
                <svg aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
            </div>
            <input
                type="search"
                className="block w-full p-4 pl-10 text-sm rounded-lg outline-none transition-all"
                style={{
                    background: 'rgba(15, 23, 42, 0.6)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    color: '#f8fafc',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}
                placeholder="Search charities by name..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onFocus={e => e.currentTarget.style.borderColor = '#10b981'}
                onBlur={e => e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)'}
            />
        </div>
    );
}
