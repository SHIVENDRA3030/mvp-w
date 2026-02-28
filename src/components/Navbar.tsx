import { useState, useEffect } from 'react'
import { Menu, X, ShoppingBag, User } from 'lucide-react'

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container">
                <a href="#" className="navbar-logo">
                    <div className="navbar-logo-icon">B</div>
                    <span className="navbar-logo-text">Barrel & Bond</span>
                </a>

                <div className="navbar-links">
                    <a href="#how-it-works" className="navbar-link">How It Works</a>
                    <a href="#collection" className="navbar-link">Collection</a>
                    <a href="#subscriptions" className="navbar-link">Subscribe</a>
                    <a href="#testimonials" className="navbar-link">Reviews</a>
                </div>

                <div className="navbar-actions">
                    <button className="btn-ghost" style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                        <User size={18} />
                    </button>
                    <button className="btn-ghost" style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', position: 'relative' }}>
                        <ShoppingBag size={18} />
                        <span style={{
                            position: 'absolute', top: '-2px', right: '-6px',
                            width: '16px', height: '16px', background: 'var(--color-primary)',
                            borderRadius: '50%', fontSize: '0.6rem', fontWeight: 700,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: 'var(--color-bg-deep)'
                        }}>2</span>
                    </button>
                    <a href="#subscriptions" className="btn btn-primary" style={{ padding: '0.65rem 1.25rem', fontSize: '0.75rem' }}>
                        Join Now
                    </a>
                    <button className="navbar-mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)}>
                        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div style={{
                    position: 'absolute', top: '100%', left: 0, right: 0,
                    background: 'var(--color-bg-card)', borderBottom: '1px solid var(--color-border)',
                    padding: 'var(--space-md)', display: 'flex', flexDirection: 'column', gap: '0.75rem'
                }}>
                    <a href="#how-it-works" className="navbar-link" onClick={() => setMobileOpen(false)}>How It Works</a>
                    <a href="#collection" className="navbar-link" onClick={() => setMobileOpen(false)}>Collection</a>
                    <a href="#subscriptions" className="navbar-link" onClick={() => setMobileOpen(false)}>Subscribe</a>
                    <a href="#testimonials" className="navbar-link" onClick={() => setMobileOpen(false)}>Reviews</a>
                </div>
            )}
        </nav>
    )
}
