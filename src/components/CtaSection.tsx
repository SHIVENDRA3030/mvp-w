import { ArrowRight, Shield } from 'lucide-react'

export default function CtaSection() {
    return (
        <section className="section cta-section">
            <div className="container">
                <div className="cta-content">
                    <div className="section-label" style={{ justifyContent: 'center' }}>
                        Ready to Start?
                    </div>
                    <h2 className="cta-title">
                        Your Perfect Bottle<br />Is Waiting
                    </h2>
                    <p className="cta-desc">
                        Join thousands of whiskey enthusiasts who've upgraded their home bar.
                        First box ships within 48 hours. Cancel anytime — no strings attached.
                    </p>
                    <div className="cta-buttons">
                        <a href="#subscriptions" className="btn btn-primary">
                            Choose Your Plan
                            <ArrowRight size={16} />
                        </a>
                        <button className="btn btn-outline">
                            Take the Taste Quiz
                        </button>
                    </div>
                    <div className="cta-guarantee">
                        <Shield size={14} />
                        <span>30-day satisfaction guarantee • No commitment • Free shipping</span>
                    </div>
                </div>
            </div>
        </section>
    )
}
