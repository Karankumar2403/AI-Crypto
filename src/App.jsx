import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from '@studio-freight/lenis'

import Hero from './components/Hero'
import SocialProofBar from './components/SocialProofBar'
import Features from './components/Features'
import Comparison from './components/Comparison'
import Stats from './components/Stats'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

function App() {
    useEffect(() => {
        // Lenis smooth scroll
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smooth: true,
        })

        function raf(time) {
            lenis.raf(time)
            requestAnimationFrame(raf)
        }

        requestAnimationFrame(raf)

        // Sync GSAP and Lenis
        gsap.ticker.add((time) => {
            lenis.raf(time * 1000)
        })
        gsap.ticker.lagSmoothing(0)

        // Global custom cursor
        const cursorDot = document.getElementById('cursor-dot')
        const cursorRing = document.getElementById('cursor-ring')

        let mouseX = 0, mouseY = 0
        let ringX = 0, ringY = 0

        const onMouseMove = (e) => {
            mouseX = e.clientX
            mouseY = e.clientY

            // Update dot immediately
            if (cursorDot) {
                cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
            }
        }

        window.addEventListener('mousemove', onMouseMove)

        // RAF loop for ring
        const renderCursor = () => {
            // Lerp for ring
            ringX += (mouseX - ringX) * 0.12
            ringY += (mouseY - ringY) * 0.12

            if (cursorRing) {
                cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
            }

            // Handle interactive hovering
            const interactiveElements = document.querySelectorAll('a, button, input, [role="button"]')
            interactiveElements.forEach(el => {
                el.addEventListener('mouseenter', () => {
                    if (cursorRing) cursorRing.classList.add('cursor-hover')
                })
                el.addEventListener('mouseleave', () => {
                    if (cursorRing) cursorRing.classList.remove('cursor-hover')
                })
            })

            requestAnimationFrame(renderCursor)
        }

        renderCursor()

        return () => {
            lenis.destroy()
            window.removeEventListener('mousemove', onMouseMove)
        }
    }, [])

    return (
        <main className="relative w-full min-h-screen bg-background text-textMain selection:bg-primary/30 selection:text-primary">
            {/* Global custom cursor elements */}
            <div id="cursor-dot" className="fixed top-0 left-0 w-2 h-2 bg-primary rounded-full pointer-events-none z-[9999] hidden md:block"></div>
            <div id="cursor-ring" className="fixed top-0 left-0 w-8 h-8 rounded-full border border-primary/30 pointer-events-none z-[9998] transition-all duration-300 ease-out hidden md:block [&.cursor-hover]:w-16 [&.cursor-hover]:h-16 [&.cursor-hover]:bg-primary/10"></div>

            <Hero />
            <SocialProofBar />
            <Features />
            <Comparison />
            <Stats />
            <Testimonials />
            <FAQ />
            <Footer />
        </main>
    )
}

export default App
