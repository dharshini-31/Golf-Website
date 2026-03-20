import { ArrowRight, Trophy, Heart, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <div className="container">
            <header className="hero fade-in" style={{ textAlign: 'center', padding: '6rem 0' }}>
                <h1 className="text-4xl" style={{ fontSize: '4rem', marginBottom: '1.5rem', filter: 'drop-shadow(0px 4px 20px rgba(99,102,241,0.2))' }}>
                    Play with <span className="text-gradient">Purpose.</span><br />
                    Win for <span className="text-gradient">Charity.</span>
                </h1>
                <p className="text-xl text-muted" style={{ maxWidth: '600px', margin: '0 auto 3rem' }}>
                    ImpactGolf is a subscription-driven platform combining golf performance tracking, massive monthly prize pools, and powerful charitable giving.
                </p>
                <div className="flex items-center justify-center gap-4">
                    <Link to="/subscribe" className="btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
                        Get Started <ArrowRight size={20} />
                    </Link>
                    <Link to="/charities" className="btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
                        Explore Charities
                    </Link>
                </div>
            </header>

            <section className="features grid grid-cols-3 gap-8 fade-in delay-200" style={{ padding: '4rem 0' }}>
                <div className="glass-card text-center" style={{ padding: '3rem 2rem' }}>
                    <div style={{ display: 'inline-flex', padding: '1rem', borderRadius: '50%', background: 'rgba(236, 72, 153, 0.1)', color: 'var(--secondary)', marginBottom: '1.5rem' }}>
                        <Activity size={32} />
                    </div>
                    <h3 className="text-2xl" style={{ marginBottom: '1rem' }}>Track Performance</h3>
                    <p className="text-muted">Enter your top 5 Stableford scores. Focus on precision, track your progress automatically.</p>
                </div>

                <div className="glass-card text-center" style={{ padding: '3rem 2rem' }}>
                    <div style={{ display: 'inline-flex', padding: '1rem', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', marginBottom: '1.5rem' }}>
                        <Trophy size={32} />
                    </div>
                    <h3 className="text-2xl" style={{ marginBottom: '1rem' }}>Win Big Prizes</h3>
                    <p className="text-muted">Participate in algorithmic monthly draws. Match your scores, win the Jackpot.</p>
                </div>

                <div className="glass-card text-center" style={{ padding: '3rem 2rem' }}>
                    <div style={{ display: 'inline-flex', padding: '1rem', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', marginBottom: '1.5rem' }}>
                        <Heart size={32} />
                    </div>
                    <h3 className="text-2xl" style={{ marginBottom: '1rem' }}>Support Causes</h3>
                    <p className="text-muted">Every subscription impacts lives. Pledge at least 10% strictly to the charity of your choice.</p>
                </div>
            </section>

            <section className="how-it-works fade-in delay-300" style={{ padding: '4rem 0', textAlign: 'center' }}>
                <div className="glass-card" style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.05) 0%, rgba(236,72,153,0.05) 100%)' }}>
                    <h2 className="text-4xl" style={{ marginBottom: '2rem' }}>The <span className="text-gradient">Draw Engine</span></h2>
                    <div className="grid grid-cols-3 gap-8">
                        <div>
                            <h4 className="text-xl" style={{ color: 'var(--success)' }}>5-Number Match</h4>
                            <p className="text-muted mt-2">40% Prize Pool (Jackpot Roll-over)</p>
                        </div>
                        <div>
                            <h4 className="text-xl" style={{ color: 'var(--warning)' }}>4-Number Match</h4>
                            <p className="text-muted mt-2">35% Prize Pool</p>
                        </div>
                        <div>
                            <h4 className="text-xl" style={{ color: 'var(--primary)' }}>3-Number Match</h4>
                            <p className="text-muted mt-2">25% Prize Pool</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
