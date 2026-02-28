import { Star } from 'lucide-react'

const testimonials = [
    {
        text: "I've discovered more incredible bottles in 3 months than I had in the past 3 years of browsing liquor stores. The Connoisseur box is absolutely worth it.",
        name: 'Marcus Chen',
        title: 'Member since 2024',
        initials: 'MC',
        rating: 5
    },
    {
        text: "The preference quiz nailed my taste on the first try. They sent me a smoky Islay I never would have picked myself — now it's my go-to Friday pour.",
        name: 'Sarah Kovalev',
        title: 'The Collector Plan',
        initials: 'SK',
        rating: 5
    },
    {
        text: "As a gift, this was a home run. My dad opens his box every month like it's Christmas. The tasting notes make him feel like a real sommelier.",
        name: 'James Okafor',
        title: 'Gift Subscriber',
        initials: 'JO',
        rating: 5
    },
    {
        text: "Finally a subscription that actually listens. I said no peat, and they've never sent me anything peated. That kind of attention to detail is rare.",
        name: 'Emily Torres',
        title: 'Member since 2023',
        initials: 'ET',
        rating: 5
    },
    {
        text: "The FedEx hold-at-location option is a game-changer for my apartment. No more worrying about packages sitting in the lobby. And the whiskey? Outstanding.",
        name: 'David Park',
        title: 'The Explorer Plan',
        initials: 'DP',
        rating: 5
    },
    {
        text: "The bottle history tracker helps me remember what I've tried and loved. I've started building a real collection thanks to their recommendations.",
        name: 'Rachel Nguyen',
        title: 'The Connoisseur Plan',
        initials: 'RN',
        rating: 5
    },
]

export default function Testimonials() {
    return (
        <section className="section testimonials-section" id="testimonials">
            <div className="container">
                <div style={{ textAlign: 'center', maxWidth: '580px', margin: '0 auto' }}>
                    <div className="section-label" style={{ justifyContent: 'center' }}>
                        What Members Say
                    </div>
                    <h2 className="section-title">Trusted by Whiskey<br />Lovers Everywhere</h2>
                </div>

                <div className="testimonials-grid">
                    {testimonials.map((t) => (
                        <div key={t.name} className="testimonial-card">
                            <div className="testimonial-stars">
                                {Array.from({ length: t.rating }).map((_, i) => (
                                    <Star key={i} size={16} fill="currentColor" />
                                ))}
                            </div>
                            <p className="testimonial-text">"{t.text}"</p>
                            <div className="testimonial-author">
                                <div className="testimonial-avatar">{t.initials}</div>
                                <div>
                                    <div className="testimonial-author-name">{t.name}</div>
                                    <div className="testimonial-author-title">{t.title}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
