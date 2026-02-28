import { ClipboardList, Package, Truck } from 'lucide-react'

const steps = [
    {
        number: '01',
        icon: ClipboardList,
        title: 'Tell Us Your Taste',
        desc: 'Take our quick palate quiz — smoky, sweet, spicy, or smooth. We\'ll learn what you love and what you\'d rather skip.',
    },
    {
        number: '02',
        icon: Package,
        title: 'We Curate Your Box',
        desc: 'Our experts match bottles to your profile from 500+ labels, from rare small-batch finds to beloved classics.',
    },
    {
        number: '03',
        icon: Truck,
        title: 'Delivered to Your Door',
        desc: 'Your mystery box ships monthly with tracking, tasting notes, and food pairing cards. FedEx hold-at-location available.',
    },
]

export default function HowItWorks() {
    return (
        <section className="section how-it-works" id="how-it-works">
            <div className="container">
                <div className="section-label">The Process</div>
                <h2 className="section-title">Three Steps to Your<br />Perfect Dram</h2>
                <p className="section-subtitle">
                    No more guessing at the liquor store. We handle the hard part — you just show up and pour.
                </p>

                <div className="how-it-works-grid">
                    {steps.map((step) => (
                        <div key={step.number} className="step-card">
                            <div className="step-number">{step.number}</div>
                            <div className="step-icon">
                                <step.icon size={24} />
                            </div>
                            <h3 className="step-title">{step.title}</h3>
                            <p className="step-desc">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
