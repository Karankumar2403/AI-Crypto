import { useEffect, useRef } from 'react'
import { Activity, ShieldCheck, Zap, Database, Bitcoin, Cpu } from 'lucide-react'

// Array of clients/chains for top row
const LOGOS = [
    { name: 'Ethereum', icon: <Database className="w-6 h-6" /> },
    { name: 'Solana', icon: <Zap className="w-6 h-6" /> },
    { name: 'Base', icon: <Activity className="w-6 h-6" /> },
    { name: 'Arbitrum', icon: <Cpu className="w-6 h-6" /> },
    { name: 'Binance', icon: <Bitcoin className="w-6 h-6" /> },
    { name: 'Polygon', icon: <Database className="w-6 h-6 text-primary" /> },
]

// Array of stats for bottom row
const STATS = [
    { label: '3M+ Wallets Tracked' },
    { label: '<12ms Latency' },
    { label: '14+ Chains Live' },
    { label: 'Zero-Knowledge Secured' },
    { label: '$4.2B Volume Analyzed' },
]

export default function SocialProofBar() {
    return (
        <section className="relative w-full py-12 md:py-20 bg-background overflow-hidden border-t border-card">
            {/* Edge gradient masks */}
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"></div>
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>

            <div className="flex flex-col gap-8 md:gap-12">
                {/* ROW 1: Networks & Protocols - Scrolling Right to Left */}
                <div className="flex overflow-hidden whitespace-nowrap">
                    <div className="animate-marquee-left flex min-w-full items-center justify-around shrink-0 gap-16 px-8">
                        {[...LOGOS, ...LOGOS, ...LOGOS].map((item, idx) => (
                            <div key={idx} className="flex items-center gap-3 text-textMain/50 opacity-60 hover:opacity-100 hover:text-textMain transition-all duration-300">
                                {item.icon}
                                <span className="font-sans font-semibold text-xl md:text-2xl uppercase tracking-widest">{item.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ROW 2: System Stats - Scrolling Left to Right */}
                <div className="flex overflow-hidden whitespace-nowrap">
                    <div className="animate-marquee-right flex min-w-full items-center justify-around shrink-0 gap-16 px-8">
                        {[...STATS, ...STATS, ...STATS].map((item, idx) => (
                            <div key={idx} className="flex items-center gap-3 text-primary/80">
                                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                                <span className="font-mono text-sm md:text-base uppercase tracking-wider">{item.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
