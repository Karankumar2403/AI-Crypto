import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

// --- Micro-UI 1: Diagnostic Shuffler ---
function DiagnosticShuffler() {
    const [items, setItems] = useState([
        { chain: 'Ethereum', status: 'SYNCED', latency: '12ms' },
        { chain: 'Solana', status: 'SYNCED', latency: '8ms' },
        { chain: 'Base', status: 'SYNCED', latency: '14ms' },
        { chain: 'Arbitrum', status: 'SYNCED', latency: '11ms' }
    ])

    useEffect(() => {
        const interval = setInterval(() => {
            setItems(prev => {
                const next = [...prev]
                const first = next.shift()
                next.push(first)
                return next
            })
        }, 3000)
        return () => clearInterval(interval)
    }, [])

    return (
        <div className="w-full h-48 bg-background/50 rounded-xl border border-white/5 p-4 flex flex-col gap-2 overflow-hidden relative" style={{ perspective: '800px' }}>
            {items.map((item, idx) => (
                <div
                    key={item.chain + idx} // Force re-render animation context
                    className="flex items-center justify-between p-3 rounded-lg bg-card/80 border border-white/5"
                    style={{
                        animation: idx === items.length - 1 ? 'none' : 'flipIn 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
                        opacity: idx === 0 ? 0.3 : 1
                    }}
                >
                    <span className="font-mono text-sm text-textMain">{item.chain}</span>
                    <div className="flex items-center gap-4">
                        <span className="font-mono text-xs text-textMain/50">{item.latency}</span>
                        <span className="font-mono text-xs text-secondary bg-secondary/10 px-2 py-1 rounded">{item.status}</span>
                    </div>
                </div>
            ))}
            {/* CSS flip animation defined via Tailwind arbitrary variants in index.css but added inline style keyframes logic via standard css usually, adding minimal version here */}
            <style>{`
        @keyframes flipIn {
          0% { transform: rotateX(20deg) translateY(20px); opacity: 0; }
          100% { transform: rotateX(0deg) translateY(0); opacity: 1; }
        }
      `}</style>
        </div>
    )
}

// --- Micro-UI 2: Telemetry Typewriter ---
const MESSAGES = [
    "DETECTED: Smart money accumulating $OPE...",
    "ALERT: Whale transferred 4,200 ETH.",
    "SIGNAL: Gas fees spiking on Base.",
    "PnL UPDATE: +14.2% daily growth.",
]

function TelemetryTypewriter() {
    const [text, setText] = useState('')
    const [msgIdx, setMsgIdx] = useState(0)
    const [isScrambling, setIsScrambling] = useState(false)

    useEffect(() => {
        let currentText = ''
        const targetText = MESSAGES[msgIdx]
        let charIdx = 0

        if (isScrambling) {
            const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$'
            const scrambleInterval = setInterval(() => {
                let scrambled = ''
                for (let i = 0; i < targetText.length; i++) {
                    scrambled += chars[Math.floor(Math.random() * chars.length)]
                }
                setText(scrambled.substring(0, Math.min(20, scrambled.length)) + '...')
            }, 50)

            setTimeout(() => {
                clearInterval(scrambleInterval)
                setIsScrambling(false)
            }, 400)
            return () => clearInterval(scrambleInterval)
        }

        const typeInterval = setInterval(() => {
            if (charIdx < targetText.length) {
                currentText += targetText[charIdx]
                setText(currentText)
                charIdx++
            } else {
                clearInterval(typeInterval)
                setTimeout(() => {
                    setIsScrambling(true)
                    setMsgIdx((prev) => (prev + 1) % MESSAGES.length)
                }, 2500)
            }
        }, 30) // fast typing

        return () => clearInterval(typeInterval)
    }, [msgIdx, isScrambling])

    return (
        <div className="w-full h-48 bg-background/50 rounded-xl border border-white/5 p-5 relative font-mono flex flex-col justify-end pb-8">
            <div className="absolute top-4 right-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                <span className="text-xs text-primary font-bold">LIVE</span>
            </div>
            <p className="text-sm text-textMain/90 leading-relaxed min-h-[3rem]">
                {text}<span className="text-primary animate-pulse">|</span>
            </p>
        </div>
    )
}

// --- Micro-UI 3: Signal Graph ---
function SignalGraph() {
    const pathRef = useRef(null)

    useEffect(() => {
        // ScrollTrigger to draw graph
        gsap.fromTo(pathRef.current,
            { strokeDasharray: 1000, strokeDashoffset: 1000 },
            {
                strokeDashoffset: 0,
                duration: 2,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: pathRef.current,
                    start: 'top 80%',
                }
            }
        )
    }, [])

    return (
        <div className="w-full h-48 bg-background/50 rounded-xl border border-white/5 p-5 relative flex flex-col justify-between">
            <div className="flex justify-between items-start font-mono text-sm">
                <span className="text-textMain/70">AGGREGATE PnL</span>
                <span className="text-secondary font-bold">+24.8%</span>
            </div>
            <div className="w-full h-24 relative mt-4">
                <svg viewBox="0 0 400 100" className="w-full h-full preserve-3d overflow-visible">
                    {/* Grid lines */}
                    <line x1="0" y1="20" x2="400" y2="20" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                    <line x1="0" y1="50" x2="400" y2="50" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                    <line x1="0" y1="80" x2="400" y2="80" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />

                    {/* The Graph */}
                    <path
                        ref={pathRef}
                        d="M 0 80 Q 40 80 80 60 T 160 50 T 240 70 T 320 30 T 400 10"
                        fill="none"
                        stroke="#00FF87"
                        strokeWidth="3"
                        className="filter drop-shadow-[0_0_8px_rgba(0,255,135,0.5)]"
                    />

                    {/* Data Points */}
                    <circle cx="160" cy="50" r="4" fill="#0D110C" stroke="#00FF87" strokeWidth="2" className="animate-pulse" />
                    <circle cx="320" cy="30" r="4" fill="#0D110C" stroke="#00FF87" strokeWidth="2" className="animate-pulse" style={{ animationDelay: '1s' }} />
                    <circle cx="400" cy="10" r="4" fill="#C8F400" stroke="#00FF87" strokeWidth="2" />
                </svg>
            </div>
        </div>
    )
}

export default function Features() {
    const containerRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.feature-card',
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    stagger: 0.15,
                    duration: 0.8,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: 'top 75%'
                    }
                }
            )
        }, containerRef)
        return () => ctx.revert()
    }, [])

    return (
        <section id="features" ref={containerRef} className="py-24 px-6 md:px-16 bg-background">
            <div className="max-w-6xl mx-auto">
                <div className="mb-16">
                    <h2 className="font-drama text-5xl md:text-7xl italic text-white mb-4">The Command Center</h2>
                    <p className="font-sans text-textMain/70 max-w-xl text-lg">Leave the fragmented tabs behind. Visibility requires aggregation—every chain, wallet, and signal routed to one pane of glass.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* Card 1 */}
                    <div className="feature-card bg-card rounded-[2rem] border border-primary/10 p-6 md:p-8 shadow-xl hover:border-primary/30 transition-colors duration-500">
                        <DiagnosticShuffler />
                        <h3 className="font-sans font-bold text-xl mt-8 mb-2">Omnichain Sync</h3>
                        <p className="font-sans text-sm text-textMain/60 leading-relaxed">
                            Track every wallet across Ethereum, Solana, Base, and Arbitrum simultaneously. One live feed, zero latency.
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="feature-card bg-card rounded-[2rem] border border-primary/10 p-6 md:p-8 shadow-xl hover:border-primary/30 transition-colors duration-500">
                        <TelemetryTypewriter />
                        <h3 className="font-sans font-bold text-xl mt-8 mb-2">Smart Signal Alerts</h3>
                        <p className="font-sans text-sm text-textMain/60 leading-relaxed">
                            Whale movements, price thresholds, and liquidation risks detected and pushed before they affect your PnL.
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className="feature-card bg-card rounded-[2rem] border border-primary/10 p-6 md:p-8 shadow-xl hover:border-primary/30 transition-colors duration-500">
                        <SignalGraph />
                        <h3 className="font-sans font-bold text-xl mt-8 mb-2">Real-Time PnL & Gas</h3>
                        <p className="font-sans text-sm text-textMain/60 leading-relaxed">
                            Granular breakdowns of entry/exit points, historical performance, and hidden gas fees draining your yields.
                        </p>
                    </div>

                </div>
            </div>
        </section>
    )
}
