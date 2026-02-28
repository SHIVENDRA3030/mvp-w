import { Instagram, Twitter, Facebook, Youtube } from 'lucide-react'

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    {/* Brand Column */}
                    <div>
                        <a href="#" className="navbar-logo" style={{ marginBottom: '0.5rem' }}>
                            <div className="navbar-logo-icon">B</div>
                            <span className="navbar-logo-text">Barrel & Bond</span>
                        </a>
                        <p className="footer-brand-desc">
                            Premium whiskey subscriptions curated to your taste. Discover rare bottles,
                            build your collection, and never miss a great pour.
                        </p>
                        <div className="footer-social">
                            <a href="#" className="footer-social-link"><Instagram size={18} /></a>
                            <a href="#" className="footer-social-link"><Twitter size={18} /></a>
                            <a href="#" className="footer-social-link"><Facebook size={18} /></a>
                            <a href="#" className="footer-social-link"><Youtube size={18} /></a>
                        </div>
                    </div>

                    {/* Shop */}
                    <div>
                        <h4 className="footer-heading">Shop</h4>
                        <div className="footer-links">
                            <a href="#" className="footer-link">All Whiskey</a>
                            <a href="#" className="footer-link">Bourbon</a>
                            <a href="#" className="footer-link">Scotch</a>
                            <a href="#" className="footer-link">Irish</a>
                            <a href="#" className="footer-link">Japanese</a>
                            <a href="#" className="footer-link">Gift Cards</a>
                        </div>
                    </div>

                    {/* Membership */}
                    <div>
                        <h4 className="footer-heading">Membership</h4>
                        <div className="footer-links">
                            <a href="#" className="footer-link">Plans & Pricing</a>
                            <a href="#" className="footer-link">How It Works</a>
                            <a href="#" className="footer-link">Taste Quiz</a>
                            <a href="#" className="footer-link">Gift a Membership</a>
                            <a href="#" className="footer-link">Corporate Orders</a>
                        </div>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="footer-heading">Company</h4>
                        <div className="footer-links">
                            <a href="#" className="footer-link">About Us</a>
                            <a href="#" className="footer-link">Our Experts</a>
                            <a href="#" className="footer-link">Sustainability</a>
                            <a href="#" className="footer-link">Careers</a>
                            <a href="#" className="footer-link">Contact</a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <span>© 2026 Barrel & Bond. All rights reserved. Must be 21+ to purchase.</span>
                    <div className="footer-legal-links">
                        <a href="#" className="footer-link">Privacy Policy</a>
                        <a href="#" className="footer-link">Terms of Service</a>
                        <a href="#" className="footer-link">Shipping Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
