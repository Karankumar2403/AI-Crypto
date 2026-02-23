import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'

// Particles simulation for Hero Background
function DataParticles() {
    const mountRef = useRef(null)

    useEffect(() => {
        const w = window.innerWidth
        const h = window.innerHeight

        // Scene Setup
        const scene = new THREE.Scene()
        // Reduced field of view, further back
        const camera = new THREE.PerspectiveCamera(75, w / h, 0.1, 1000)
        camera.position.z = 120

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false })
        renderer.setSize(w, h)
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)) // performance clamp
        mountRef.current.appendChild(renderer.domElement)

        // Particles Data
        const particlesCount = 3500
        const positions = new Float32Array(particlesCount * 3)
        const colors = new Float32Array(particlesCount * 3)

        const colorPrimary = new THREE.Color('#C8F400')
        const colorSecondary = new THREE.Color('#00FF87')

        for (let i = 0; i < particlesCount; i++) {
            // Sphere distribution
            const theta = Math.random() * Math.PI * 2
            const phi = Math.acos(Math.random() * 2 - 1)
            const radius = 60 + Math.random() * 80

            positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
            positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
            positions[i * 3 + 2] = radius * Math.cos(phi)

            // Interpolate colors between the two neon accents
            const mixedColor = colorPrimary.clone().lerp(colorSecondary, Math.random())
            colors[i * 3] = mixedColor.r
            colors[i * 3 + 1] = mixedColor.g
            colors[i * 3 + 2] = mixedColor.b
        }

        const geometry = new THREE.BufferGeometry()
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

        // Material
        const material = new THREE.PointsMaterial({
            size: 0.8,
            vertexColors: true,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending
        })

        const particlesSystem = new THREE.Points(geometry, material)
        scene.add(particlesSystem)

        // Mouse Interaction
        let mouseX = 0
        let mouseY = 0
        let targetX = 0
        let targetY = 0

        const handleMouseMove = (event) => {
            // normalize -1 to 1
            mouseX = (event.clientX / w) * 2 - 1
            mouseY = -(event.clientY / h) * 2 + 1
        }

        window.addEventListener('mousemove', handleMouseMove)

        // Handle Resize
        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight
            camera.updateProjectionMatrix()
            renderer.setSize(window.innerWidth, window.innerHeight)
        }
        window.addEventListener('resize', handleResize)

        // Animation Loop
        const clock = new THREE.Clock()

        renderer.setAnimationLoop(() => {
            const elapsedTime = clock.getElapsedTime()

            // slow continuous rotation
            particlesSystem.rotation.y = elapsedTime * 0.05

            // subtle noise translation
            particlesSystem.position.y = Math.sin(elapsedTime * 0.5) * 4

            // mouse lerp mapping max tilt 8deg (~0.14 radians)
            targetX = mouseX * 0.14
            targetY = mouseY * 0.14

            particlesSystem.rotation.x += 0.05 * (targetY - particlesSystem.rotation.x)
            particlesSystem.rotation.y += 0.05 * (targetX - particlesSystem.rotation.y)

            renderer.render(scene, camera)
        })

        return () => {
            window.removeEventListener('resize', handleResize)
            window.removeEventListener('mousemove', handleMouseMove)
            renderer.setAnimationLoop(null)
            if (mountRef.current && mountRef.current.contains(renderer.domElement)) {
                mountRef.current.removeChild(renderer.domElement)
            }
            geometry.dispose()
            material.dispose()
            renderer.dispose()
        }
    }, [])

    return (
        <div
            ref={mountRef}
            className="absolute inset-0 z-0 pointer-events-none opacity-0"
            id="hero-canvas"
        />
    )
}

export default function Hero() {
    const heroRef = useRef(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        date: new Date().toISOString().split('T')[0],
        crypto: 'Ethereum'
    })
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsSubmitting(true)
        try {
            // Replace this URL with the actual webhook URL
            await fetch('https://webhook.site/placeholder-url', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            })
            alert('Data submitted successfully! (Replace webhook URL in Hero.jsx)')
            setIsModalOpen(false)
        } catch (error) {
            console.error('Webhook error:', error)
            alert('Failed to send data.')
        }
        setIsSubmitting(false)
    }

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Initial Load Sequence
            const tl = gsap.timeline()

            // Stagger texts
            tl.to('.hero-anim', {
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.12,
                ease: 'power3.out',
                delay: 0.2
            })

            // Trigger canvas fade
            tl.to('#hero-canvas', {
                opacity: 1,
                duration: 1.5,
                ease: 'power2.inOut'
            }, "-=0.5")

        }, heroRef)

        return () => ctx.revert()
    }, [])

    // Floating Island Navbar scrolled state setup
    useEffect(() => {
        const nav = document.getElementById('floating-nav')
        if (!nav) return

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) {
                    nav.classList.add('backdrop-blur-xl', 'bg-card/70', 'border', 'border-white/10')
                    nav.classList.remove('bg-transparent', 'border-transparent')
                } else {
                    nav.classList.remove('backdrop-blur-xl', 'bg-card/70', 'border', 'border-white/10')
                    nav.classList.add('bg-transparent', 'border-transparent')
                }
            },
            { threshold: 0.1 }
        )

        observer.observe(heroRef.current)
        return () => observer.disconnect()
    }, [])

    return (
        <section ref={heroRef} className="relative w-full h-[100dvh] flex items-end pb-12 px-6 md:pb-20 md:px-16 overflow-hidden">
            {/* Background Data Layer */}
            <DataParticles />

            {/* Gradient Overlay bottom to top */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent z-0 pointer-events-none"></div>

            {/* Floating Island Navbar */}
            <nav id="floating-nav" className="fixed top-6 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full flex items-center gap-8 z-50 transition-all duration-400 ease-out bg-transparent border border-transparent">
                <span className="font-sans font-bold text-lg tracking-tight text-textMain">CHAINPULSE</span>
                <div className="hidden md:flex items-center gap-6 text-sm font-mono text-textMain/70">
                    <a href="#features" className="hover:text-primary transition-colors">FEATURES</a>
                    <a href="#comparison" className="hover:text-primary transition-colors">VS THE REST</a>
                </div>
                <button className="text-sm font-bold font-sans bg-transparent text-primary hover:text-background hover:bg-primary px-4 py-2 rounded-full border border-primary transition-all duration-300">
                    APP
                </button>
            </nav>

            <div className="relative z-10 max-w-5xl w-full">
                {/* Line 1 */}
                <div className="overflow-hidden mb-2">
                    <div className="hero-anim opacity-0 translate-y-12 inline-block">
                        <span className="font-sans font-bold text-3xl md:text-5xl lg:text-6xl text-textMain tracking-tight">Real-Time. Cross-Chain.</span>
                    </div>
                </div>

                {/* Line 2 The Drama */}
                <div className="overflow-hidden mb-6">
                    <div className="hero-anim opacity-0 translate-y-20 inline-block leading-none">
                        <h1 className="font-drama text-5xl md:text-8xl lg:text-[7rem] italic tracking-tight text-white m-0">
                            God Mode for <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#C8F400] to-[#00FF87]">Traders</span>.
                        </h1>
                    </div>
                </div>

                {/* Line 3 description */}
                <div className="overflow-hidden mb-10">
                    <p className="hero-anim opacity-0 translate-y-10 font-sans text-lg md:text-xl text-textMain/70 max-w-xl">
                        ChainPulse is the SaaS crypto portfolio tracker that gives you instant visibility into holdings, PnL, gas fees, and signals across every chain in one command-center.
                    </p>
                </div>

                {/* CTA */}
                <div className="overflow-hidden">
                    <div className="hero-anim opacity-0 translate-y-10 inline-block">
                        <button onClick={() => setIsModalOpen(true)} className="inline-flex items-center justify-center gap-3 bg-gradient-to-br from-[#C8F400] to-[#00FF87] text-background font-sans font-bold text-lg px-8 py-4 rounded-xl hover:scale-105 transition-transform duration-300 shadow-[0_0_30px_rgba(200,244,0,0.3)]">
                            Connect Wallet
                            <span className="font-mono text-xs font-normal mix-blend-difference bg-black/10 px-2 py-1 rounded">60s SETUP</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm pointer-events-auto">
                    <div className="bg-card w-full max-w-md rounded-2xl border border-primary/20 p-6 shadow-2xl relative">
                        <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-textMain/50 hover:text-white">✕</button>
                        <h2 className="font-drama text-4xl italic text-primary mb-6">Connect & Buy</h2>

                        <form onSubmit={handleSubmit} className="flex flex-col gap-4 font-sans">
                            <div>
                                <label className="block text-xs font-mono text-textMain/60 mb-1">NAME</label>
                                <input required type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full bg-background border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="DegenTrader" />
                            </div>

                            <div>
                                <label className="block text-xs font-mono text-textMain/60 mb-1">EMAIL</label>
                                <input required type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} className="w-full bg-background border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="degen@example.com" />
                            </div>

                            <div>
                                <label className="block text-xs font-mono text-textMain/60 mb-1">DATE</label>
                                <input required type="date" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} className="w-full bg-background border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary transition-colors" />
                            </div>

                            <div>
                                <label className="block text-xs font-mono text-textMain/60 mb-1">CRYPTO TO BUY</label>
                                <select value={formData.crypto} onChange={e => setFormData({ ...formData, crypto: e.target.value })} className="w-full bg-background border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary transition-colors appearance-none">
                                    <option value="Ethereum">Ethereum (ETH)</option>
                                    <option value="Solana">Solana (SOL)</option>
                                    <option value="Bitcoin">Bitcoin (BTC)</option>
                                    <option value="Chainlink">Chainlink (LINK)</option>
                                </select>
                            </div>

                            <button type="submit" disabled={isSubmitting} className="w-full bg-primary text-background font-bold py-4 rounded-lg mt-4 hover:opacity-90 transition-opacity disabled:opacity-50">
                                {isSubmitting ? 'PROCESSING...' : 'INITIALIZE TARGET'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </section>
    )
}
