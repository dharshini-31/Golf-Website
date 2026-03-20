import { Link } from 'react-router-dom';

export default function CharityCard({ charity, onSelect, isSelected }) {
    return (
        <div
            className={`relative overflow-hidden transition-all duration-300 rounded-2xl ${isSelected ? 'ring-2 ring-emerald-400 transform scale-[1.02]' : 'hover:transform hover:-translate-y-2'
                }`}
            style={{
                background: 'rgba(15, 23, 42, 0.8)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                border: isSelected ? '1px solid #34d399' : '1px solid rgba(255, 255, 255, 0.1)',
                boxShadow: isSelected ? '0 0 20px rgba(52, 211, 153, 0.4)' : '0 8px 32px rgba(0, 0, 0, 0.3)',
                color: '#f8fafc',
                display: 'flex',
                flexDirection: 'column'
            }}
        >
            <div className="h-48 overflow-hidden relative">
                <img
                    src={charity.image}
                    alt={charity.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: 'rgba(0,0,0,0.6)',
                    backdropFilter: 'blur(4px)',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '9999px',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    border: '1px solid rgba(255,255,255,0.2)'
                }}>
                    {charity.category}
                </div>
            </div>

            <div className="p-6 flex flex-col flex-1">
                <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {charity.name}
                </h3>
                <p className="text-sm mb-4 flex-1" style={{ color: '#cbd5e1', lineHeight: '1.6' }}>
                    {charity.description}
                </p>

                <div className="mb-6 p-3 rounded-lg" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <p className="text-xs text-emerald-400 font-semibold uppercase tracking-wider mb-1">Impact</p>
                    <p className="text-sm font-medium">{charity.impact}</p>
                </div>

                <div className="flex gap-3 mt-auto">
                    <Link
                        to={`/charity/${charity.id}`}
                        className="flex-1 text-center py-2.5 px-4 rounded-lg text-sm font-semibold transition-colors"
                        style={{
                            background: 'rgba(255,255,255,0.1)',
                            border: '1px solid rgba(255,255,255,0.2)'
                        }}
                        onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
                        onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                    >
                        Details
                    </Link>
                    <button
                        onClick={() => onSelect(charity.id)}
                        className="flex-1 py-2.5 px-4 rounded-lg text-sm font-bold transition-all text-white shadow-lg"
                        style={{
                            background: isSelected ? '#10b981' : 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
                        }}
                        onMouseOver={e => !isSelected && (e.currentTarget.style.transform = 'scale(1.05)')}
                        onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                    >
                        {isSelected ? 'Selected' : 'Select'}
                    </button>
                </div>
            </div>
        </div>
    );
}
