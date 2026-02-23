import { useState } from 'react'
import { Plus } from 'lucide-react'

const FAQS = [
    {
        q: "Is ChainPulse non-custodial?",
        a: "100%. We only need read access to your public addresses. ChainPulse never requests private keys, seed phrases, or signature execution permissions."
    },
    {
        q: "Which wallets are supported?",
        a: "Metamask, Phantom, Rabby, Coinbase Wallet, Trust Wallet, and Ledger hardware integration. If it's on a supported chain, we can track it."
    },
    {
        q: "How fast is 'Real-Time'?",
        a: "We run our own dedicated nodes bypassing standard public RPC limits. The dashboard updates within 12-15ms of a block confirmation on base layer chains."
    },
    {
        q: "Can I set custom alerts for specific tokens?",
        a: "Yes. You can configure price thresholds, volume anomalies, or specific wallet tracking (whale watching) directly from the command center."
    },
    {
        q: "How does the gas fee breakdown work?",
        a: "We parse historic transaction data and calculate exact gas expenditures across all L1s and L2s, giving you a true net PnL rather than gross estimates."
    }
]

export default function FAQ() {
    const [openIdx, setOpenIdx] = useState(0)

    return (
        <section className="py-24 px-6 md:px-16 bg-background">
            <div className="max-w-3xl mx-auto">
                <h2 className="font-drama text-5xl italic text-white mb-12 text-center">Intel & Operations</h2>

                <div className="flex flex-col gap-4">
                    {FAQS.map((faq, idx) => {
                        const isOpen = idx === openIdx
                        return (
                            <div
                                key={idx}
                                className={`border rounded-2xl transition-all duration-300 overflow-hidden ${isOpen ? 'border-primary/30 bg-card/50' : 'border-white/5 bg-transparent hover:border-white/10'}`}
                            >
                                <button
                                    className="w-full flex items-center justify-between p-6 text-left"
                                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                                >
                                    <span className="font-sans font-bold text-lg text-textMain">{faq.q}</span>
                                    <div className={`p-2 rounded-full transition-transform duration-300 ${isOpen ? 'rotate-45 bg-primary/20 text-primary' : 'bg-white/5 text-white/50'}`}>
                                        <Plus className="w-5 h-5" />
                                    </div>
                                </button>

                                <div
                                    className="px-6 pb-6"
                                    style={{
                                        display: isOpen ? 'block' : 'none',
                                        animation: isOpen ? 'fadeIn 0.4s ease forwards' : 'none'
                                    }}
                                >
                                    <p className="font-sans text-textMain/70 leading-relaxed max-w-2xl">{faq.a}</p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
            <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
        </section>
    )
}
