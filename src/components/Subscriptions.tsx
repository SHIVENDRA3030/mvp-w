import { Check, Flame, Crown, Sparkles } from 'lucide-react'

const plans = [
    {
        icon: Flame,
        name: 'The Explorer',
        tagline: 'Perfect for the curious sipper',
        price: 79,
        featured: false,
        features: [
            '1 curated bottle per month',
            'Tasting notes & pairing guide',
            'Access to member community',
            'Swap or skip anytime',
            'Free shipping over $75',
        ],
    },
    {
        icon: Crown,
        name: 'The Connoisseur',
        tagline: 'Our most popular choice',
        price: 149,
        featured: true,
        features: [
            '2 premium bottles per month',
            'Exclusive rare & limited releases',
            'Tasting notes & pairing guide',
            'Priority access to new drops',
            'Free shipping always',
            'Build your flavor profile',
        ],
    },
    {
        icon: Sparkles,
        name: 'The Collector',
        tagline: 'For the true aficionado',
        price: 249,
        featured: false,
        features: [
            '3 top-shelf bottles per month',
            'Vintage & allocated bottles',
            'Personal whiskey concierge',
            'VIP distillery event invites',
            'Custom engraved bottle option',
            'Free shipping & gift wrapping',
        ],
    },
]

export default function Subscriptions() {
    return (
        <section className="section subscription-section" id="subscriptions">
            <div className="container">
                <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto' }}>
                    <div className="section-label" style={{ justifyContent: 'center' }}>
                        Membership Plans
                    </div>
                    <h2 className="section-title">Choose Your<br />Mystery Box</h2>
                    <p className="section-subtitle" style={{ margin: '0 auto var(--space-md)' }}>
                        Every box is tailored to your taste. The longer you stay, the better we know you.
                    </p>
                </div>

                <div className="subscription-grid">
                    {plans.map((plan) => (
                        <div key={plan.name} className={`sub-card ${plan.featured ? 'featured' : ''}`}>
                            {plan.featured && <span className="sub-popular">Most Popular</span>}
                            <div className="sub-icon">
                                <plan.icon size={26} />
                            </div>
                            <h3 className="sub-name">{plan.name}</h3>
                            <p className="sub-tagline">{plan.tagline}</p>
                            <div className="sub-price-row">
                                <span className="sub-price">${plan.price}</span>
                                <span className="sub-price-period">/month</span>
                            </div>
                            <div className="sub-features">
                                {plan.features.map((feature) => (
                                    <div key={feature} className="sub-feature">
                                        <span className="sub-feature-icon">
                                            <Check size={16} />
                                        </span>
                                        {feature}
                                    </div>
                                ))}
                            </div>
                            <button className={`btn sub-cta ${plan.featured ? 'btn-primary' : 'btn-outline'}`}>
                                {plan.featured ? 'Get Started' : 'Choose Plan'}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
