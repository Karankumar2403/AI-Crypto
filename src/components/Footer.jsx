export default function Footer() {
    const year = new Date().getFullYear()

    return (
        <footer className="bg-[#050604] pt-20 pb-10 px-6 md:px-16 rounded-t-[3.5rem] mt-10">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12 mb-16">

                <div className="max-w-sm">
                    <span className="font-sans font-bold text-2xl tracking-tight text-textMain mb-4 block">CHAINPULSE</span>
                    <p className="font-sans text-sm text-textMain/50 mb-8">God mode for cryptocurrency traders. Instant visibility into holdings, PnL, gas fees, and signals across every chain in one command-center.</p>

                    <div className="inline-flex items-center gap-3 px-4 py-2 bg-card rounded-lg border border-white/5">
                        <span className="w-2 h-2 rounded-full bg-secondary animate-pulse shadow-[0_0_8px_#00FF87]"></span>
                        <span className="font-mono text-xs text-textMain/70 uppercase tracking-widest">System Operational</span>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-12 md:gap-24">
                    {/* Col 1 */}
                    <div className="flex flex-col gap-4">
                        <h4 className="font-mono text-xs text-textMain/40 uppercase tracking-widest mb-2">Platform</h4>
                        <a href="#" className="font-sans text-sm text-textMain/80 hover:text-primary transition-colors">Terminal</a>
                        <a href="#" className="font-sans text-sm text-textMain/80 hover:text-primary transition-colors">Pricing</a>
                        <a href="#" className="font-sans text-sm text-textMain/80 hover:text-primary transition-colors">Supported Chains</a>
                        <a href="#" className="font-sans text-sm text-textMain/80 hover:text-primary transition-colors">API Docs</a>
                    </div>

                    {/* Col 2 */}
                    <div className="flex flex-col gap-4">
                        <h4 className="font-mono text-xs text-textMain/40 uppercase tracking-widest mb-2">Legal</h4>
                        <a href="#" className="font-sans text-sm text-textMain/80 hover:text-primary transition-colors">Terms of Service</a>
                        <a href="#" className="font-sans text-sm text-textMain/80 hover:text-primary transition-colors">Privacy Policy</a>
                        <a href="#" className="font-sans text-sm text-textMain/80 hover:text-primary transition-colors">Security</a>
                        <a href="#" className="font-sans text-sm text-textMain/80 hover:text-primary transition-colors">Twitter</a>
                    </div>
                </div>

            </div>

            <div className="max-w-7xl mx-auto border-t border-white/10 pt-8 flex items-center justify-between text-xs font-mono text-textMain/30 uppercase tracking-wider">
                <span>© {year} ChainPulse Inc.</span>
                <span>Void-Tested / Battle-Ready</span>
            </div>
        </footer>
    )
}
