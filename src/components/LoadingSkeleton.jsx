export default function LoadingSkeleton() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
                <div key={i} className="rounded-2xl overflow-hidden animate-pulse" style={{ background: 'rgba(15, 23, 42, 0.5)', border: '1px solid rgba(255,255,255,0.05)' }}>
                    {/* Image skeleton */}
                    <div className="h-48" style={{ background: 'rgba(255,255,255,0.05)' }}></div>

                    <div className="p-6">
                        {/* Title skeleton */}
                        <div className="h-6 w-3/4 rounded mb-4" style={{ background: 'rgba(255,255,255,0.1)' }}></div>

                        {/* Description lines */}
                        <div className="space-y-2 mb-6">
                            <div className="h-3 w-full rounded" style={{ background: 'rgba(255,255,255,0.05)' }}></div>
                            <div className="h-3 w-5/6 rounded" style={{ background: 'rgba(255,255,255,0.05)' }}></div>
                        </div>

                        {/* Impact block */}
                        <div className="h-16 rounded-lg mb-6 w-full" style={{ background: 'rgba(255,255,255,0.03)' }}></div>

                        {/* Buttons */}
                        <div className="flex gap-3">
                            <div className="h-10 flex-1 rounded-lg" style={{ background: 'rgba(255,255,255,0.05)' }}></div>
                            <div className="h-10 flex-1 rounded-lg" style={{ background: 'rgba(255,255,255,0.1)' }}></div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
