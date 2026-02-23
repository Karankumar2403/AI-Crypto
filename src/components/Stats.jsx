import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const STATS_DATA = [
    { value: 14, suffix: '+', label: 'Supported Chains' },
    { value: 4, suffix: '.2B', prefix: '$', label: 'Volume Analyzed' },
    { value: 12, suffix: 'ms', label: 'Average Latency' }
]

export default function Stats() {
    const sectionRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            const counters = document.querySelectorAll('.stat-counter')

            counters.forEach(counter => {
                const target = parseFloat(counter.getAttribute('data-target'))

                gsap.to(counter, {
                    innerHTML: target,
                    duration: 2,
                    ease: 'power2.out',
                    snap: { innerHTML: target % 1 === 0 ? 1 : 0.1 },
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 80%',
                    }
                })
            })
        }, sectionRef)
        return () => ctx.revert()
    }, [])

    return (
        <section ref={sectionRef} className="py-20 px-6 md:px-16 bg-background">
            <div className="max-w-6xl mx-auto rounded-3xl bg-card p-12 py-16 border border-primary/5 flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left shadow-2xl">
                {STATS_DATA.map((stat, idx) => (
                    <div key={idx} className="flex flex-col items-center md:items-start grow">
                        <div className="font-sans font-bold text-5xl md:text-7xl text-white mb-2 flex items-baseline">
                            {stat.prefix}<span className="stat-counter" data-target={stat.value}>0</span>{stat.suffix}
                        </div>
                        <div className="font-mono text-sm text-secondary uppercase tracking-widest bg-secondary/10 px-3 py-1 rounded inline-block">
                            {stat.label}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
