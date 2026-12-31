import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { LandingNavbar } from '@/components/landing/LandingNavbar/LandingNavbar'
import { Hero } from '@/components/landing/Hero/Hero'
import { PopularServices } from '@/components/landing/PopularServices/PopularServices'
import { HowItWorks } from '@/components/landing/HowItWorks/HowItWorks'
import { WhyChoose } from '@/components/landing/WhyChoose/WhyChoose'
import { ForProviders } from '@/components/landing/ForProviders/ForProviders'
import { Faq } from '@/components/landing/Faq/Faq'
import { FinalCta } from '@/components/landing/FinalCta/FinalCta'
import { Footer } from '@/components/landing/Footer/Footer'
import { AssistantWidget } from '@/components/assistant/AssistantWidget/AssistantWidget'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function Landing() {
    const root = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        const media = gsap.matchMedia(root)

        media.add('(prefers-reduced-motion: no-preference)', () => {
            gsap.from('[data-hero]', { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.12, ease: 'power2.out' })

            gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
                gsap.from(element, {
                    y: 32,
                    autoAlpha: 0,
                    duration: 0.6,
                    ease: 'power2.out',
                    scrollTrigger: { trigger: element, start: 'top 85%', once: true },
                })
            })
        })
    }, { scope: root })

    return (
        <div ref={root} className='min-h-screen bg-page'>
            <LandingNavbar />
            <main>
                <Hero />
                <PopularServices />
                <HowItWorks />
                <WhyChoose />
                <ForProviders />
                <Faq />
                <FinalCta />
            </main>
            <Footer />
            <AssistantWidget />
        </div>
    )
}