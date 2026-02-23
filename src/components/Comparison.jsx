import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { Check, X } from 'lucide-react'

const ROW_DATA = [
    { feature: 'Latency', pulse: '< 15ms', others: '1 - 5 mins' },
    { feature: 'Supported Chains', pulse: '14+ Native', others: 'Usually 3-4' },
    { feature: 'Smart Alerts', pulse: 'Predictive & Real-Time', others: 'Lagging Indicators' },
    { feature: 'Historical PnL', pulse: 'True Cost (inc. Gas)', others: 'Estimated' },
    { feature: 'Data Source', pulse: 'Direct Node RPCs', API: 'Third-party APIs' },
]

export default function Comparison() {
    const sectionRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.comp-row',
                { opacity: 0, x: -20 },
                {
                    opacity: 1,
                    x: 0,
                    stagger: 0.1,
                    duration: 0.6,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 70%'
                    }
                }
            )
        }, sectionRef)
        return () => ctx.revert()
    }, [])

    return (
        <section id="comparison" ref={sectionRef} className="py-24 px-6 md:px-16 bg-background relative border-t border-b border-card">
            <div className="max-w-4xl mx-auto">
                <div className="mb-12 text-center">
                    <h2 className="font-drama text-5xl md:text-6xl italic text-white mb-4">The Difference</h2>
                    <p className="font-mono text-sm text-primary uppercase tracking-widest">ChainPulse Volatile Data Engine vs. Legacy Trackers</p>
                </div>

                <div className="w-full bg-card/60 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden">
                    {/* Header */}
                    <div className="grid grid-cols-3 gap-4 p-6 border-b border-white/10 bg-black/40 font-mono text-xs text-textMain/50">
                        <div>CAPABILITY</div>
                        <div className="text-primary font-bold">CHAINPULSE</div>
                        <div className="text-textMain/40">THE REST</div>
                    </div>

                    {/* Rows */}
                    <div className="flex flex-col">
                        {ROW_DATA.map((row, idx) => (
                            <div key={idx} className="comp-row grid grid-cols-3 gap-4 p-6 border-b border-white/5 last:border-0 items-center hover:bg-white/[0.02] transition-colors">
                                <div className="font-sans font-semibold text-textMain/90">{row.feature}</div>
                                <div className="font-mono text-sm text-primary flex items-center gap-2">
                                    <Check className="w-4 h-4" /> {row.pulse}
                                </div>
                                <div className="font-mono text-sm text-textMain/40 flex items-center gap-2">
                                    <X className="w-4 h-4 opacity-50" /> {row.others || row.API}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
