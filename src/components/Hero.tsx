import { ArrowRight, Play } from 'lucide-react'
import { useEffect, useRef } from 'react'

export default function Hero() {
    const particlesRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (!particlesRef.current) return
        const container = particlesRef.current
        // Create floating amber particles
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div')
            particle.className = 'hero-particle'
            particle.style.left = `${Math.random() * 100}%`
            particle.style.animationDelay = `${Math.random() * 8}s`
            particle.style.animationDuration = `${6 + Math.random() * 6}s`
            particle.style.width = `${2 + Math.random() * 3}px`
            particle.style.height = particle.style.width
            container.appendChild(particle)
        }
    }, [])

    return (
        <section className="hero">
            {/* Background */}
            <div className="hero-bg">
                <img
                    className="hero-bg-image"
                    src="https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=1920&q=80"
                    alt="Whiskey barrels in a dark cellar"
                />
                <div className="hero-bg-overlay" />
                <div className="hero-bg-grain" />
            </div>

            {/* Floating Particles */}
            <div className="hero-particles" ref={particlesRef} />

            {/* Content */}
            <div className="container">
                <div className="hero-content">
                    <div className="hero-badge">
                        <span className="hero-badge-dot" />
                        Now Accepting New Members
                    </div>

                    <h1 className="hero-title">
                        Discover Your<br />
                        Next Favorite <em>Pour</em>
                    </h1>

                    <p className="hero-desc">
                        Handpicked whiskey bottles delivered to your door — curated around
                        your palate, not ours. Tell us what you love, and we'll do the rest.
                    </p>

                    <div className="hero-cta">
                        <a href="#subscriptions" className="btn btn-primary">
                            Start Your Journey
                            <ArrowRight size={16} />
                        </a>
                        <button className="btn btn-outline">
                            <Play size={14} />
                            Watch How It Works
                        </button>
                    </div>

                    <div className="hero-stats">
                        <div>
                            <div className="hero-stat-value">12K+</div>
                            <div className="hero-stat-label">Bottles Shipped</div>
                        </div>
                        <div>
                            <div className="hero-stat-value">500+</div>
                            <div className="hero-stat-label">Unique Labels</div>
                        </div>
                        <div>
                            <div className="hero-stat-value">98%</div>
                            <div className="hero-stat-label">Satisfaction</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Floating Bottle Visual */}
            <div className="hero-visual">
                <div className="hero-bottle-glow" />
                <div className="hero-bottle-ring" />
                <div className="hero-bottle-image">
                    <img
                        src="https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=400&q=80"
                        alt="Premium whiskey bottle"
                    />
                </div>
            </div>
        </section>
    )
}
