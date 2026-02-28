import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BrandsBar from './components/BrandsBar'
import HowItWorks from './components/HowItWorks'
import Products from './components/Products'
import Subscriptions from './components/Subscriptions'
import Testimonials from './components/Testimonials'
import CtaSection from './components/CtaSection'
import Footer from './components/Footer'
import AgeGate from './components/AgeGate'

function App() {
    const [ageVerified, setAgeVerified] = useState(false)

    useEffect(() => {
        const verified = localStorage.getItem('age_verified')
        if (verified === 'true') {
            setAgeVerified(true)
        }
    }, [])

    const handleAgeVerify = () => {
        localStorage.setItem('age_verified', 'true')
        setAgeVerified(true)
    }

    if (!ageVerified) {
        return <AgeGate onVerify={handleAgeVerify} />
    }

    return (
        <>
            <Navbar />
            <Hero />
            <BrandsBar />
            <HowItWorks />
            <Products />
            <Subscriptions />
            <Testimonials />
            <CtaSection />
            <Footer />
        </>
    )
}

export default App
