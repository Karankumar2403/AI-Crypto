import { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const TESTIMONIALS = [
    {
        quote: "Latency is the only thing that matters in DeFi. ChainPulse gives me 12ms execution visibility before the UI even catches up.",
        author: "0xMantle",
        role: "On-chain Sniper",
    },
    {
        quote: "I used to have 14 tabs open to track my portfolio across L2s. Now it's one terminal. The gas fee breakdown alone saved me $4k this month.",
        author: "Elena R.",
        role: "Fund Manager",
    },
    {
        quote: "The whale movement alerts are predictive, not reactive. Knowing when liquidity is drying up before the chart dumps is a literal superpower.",
        author: "DegenVault",
        role: "Pro Trader",
    }
]

export default function Testimonials() {
    const [activeIdx, setActiveIdx] = useState(0)

    const next = () => setActiveIdx((prev) => (prev + 1) % TESTIMONIALS.length)
    const prev = () => setActiveIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)

    return (
        <section className="py-24 px-6 md:px-16 bg-background relative overflow-hidden">
            <div className="max-w-4xl mx-auto relative h-[400px] flex items-center justify-center">

                {/* Navigation */}
                <div className="absolute top-1/2 -translate-y-1/2 left-0 z-50">
                    <button onClick={prev} className="p-3 rounded-full border border-white/10 text-white/50 hover:text-primary hover:border-primary hover:bg-primary/10 transition-all">
                        <ChevronLeft className="w-6 h-6" />
                    </button>
                </div>

                <div className="absolute top-1/2 -translate-y-1/2 right-0 z-50">
                    <button onClick={next} className="p-3 rounded-full border border-white/10 text-white/50 hover:text-primary hover:border-primary hover:bg-primary/10 transition-all">
                        <ChevronRight className="w-6 h-6" />
                    </button>
                </div>

                {/* Stacked Cards */}
                <div className="relative w-[300px] md:w-[600px] h-full flex items-center justify-center perspective-1000">
                    {TESTIMONIALS.map((t, idx) => {
                        const isActive = idx === activeIdx
                        // Basic stacked card logic via inline styles mapped to index distance
                        const offset = (idx - activeIdx + TESTIMONIALS.length) % TESTIMONIALS.length

                        let transform = ''
                        let opacity = 0
                        let zIndex = 0

                        if (isActive) {
                            transform = 'translateX(0) scale(1)'
                            opacity = 1
                            zIndex = 20
                        } else if (offset === 1) {
                            transform = 'translateX(clamp(20px, 5vw, 40px)) scale(0.95)'
                            opacity = 0.4
                            zIndex = 10
                        } else if (offset === TESTIMONIALS.length - 1) {
                            transform = 'translateX(clamp(-40px, -5vw, -20px)) scale(0.95)'
                            opacity = 0.4
                            zIndex = 10
                        } else {
                            transform = 'translateY(100px) scale(0.8)'
                            opacity = 0
                            zIndex = 0
                        }

                        return (
                            <div
                                key={idx}
                                className="absolute inset-x-0 w-full bg-card p-10 md:p-14 rounded-3xl border border-white/10 flex flex-col items-center text-center shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]"
                                style={{ transform, opacity, zIndex }}
                            >
                                <Quote className="w-16 h-16 text-primary/20 mb-6" />
                                <p className="font-sans text-xl md:text-2xl text-textMain/90 leading-relaxed mb-8">
                                    "{t.quote}"
                                </p>
                                <div className="flex flex-col items-center">
                                    <span className="font-sans font-bold text-white text-lg">{t.author}</span>
                                    <span className="font-mono text-sm text-primary uppercase tracking-widest">{t.role}</span>
                                </div>
                            </div>
                        )
                    })}
                </div>

            </div>
        </section>
    )
}
