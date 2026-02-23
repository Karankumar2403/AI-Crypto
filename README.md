<div align="center">

# ChainPulse ⚡ God Mode for Crypto Traders

![ChainPulse Tech Stack](https://img.shields.io/badge/Stack-React_19_|_Vite_|_Tailwind_|_GSAP_|_Three.js-C8F400?style=for-the-badge&logoColor=black)

**The cinematic, high-performance SaaS crypto portfolio tracker.**
*Instant visibility into holdings, PnL, gas fees, and signals across every chain in one command-center.*

</div>

---

## 👁️ The Vision

*ChainPulse* was built with one directive: **Eradicate the generic.** 
Traders are tired of the same white-label SaaS templates. They live inside dark, information-dense terminals. ChainPulse is a digital instrument designed to feel like a high-end trading God Mode. 

With a **Deep Void (#080A06)** palette, **Acid Yellow (#C8F400)** highlights, and hyper-responsive interactions, the UI matches the speed and intensity of the crypto market.

## ✨ Core Features

* **3D Particle Matrix Hero**: A custom WebGL (Three.js) background simulation that reacts to mouse movement, creating an immersive "on-chain" data flow experience without lagging the DOM.
* **Omnichain Sync Board**: The "Diagnostic Shuffler" provides live ping visualizations across Ethereum, Solana, Base, and Arbitrum.
* **Telemetry Typewriter**: A live, auto-scrambling signal feed that mimics terminal outputs for whale alerts and smart money movements.
* **Signal Graph**: A GSAP-animated SVG line graph representing aggregated PnL, dynamically drawing itself onto the canvas on scroll.
* **Raw Comparison Terminal**: A brutalist capability difference table comparing ChainPulse against legacy trackers.
* **Webhook Connected Terminal**: A fully functional "Connect & Buy" modal engineered to capture user intent and push structural JSON data straight to an active webhook endpoint.

## 🛠️ Technology Stack

This project is built for scale, speed, and cinematic movement:

* **Framework**: React 19 + Vite
* **Styling**: Tailwind CSS v3.4 (Custom Design Tokens)
* **Animation Engine**: GSAP 3 (Timeline + ScrollTrigger)
* **Scroll Hijack/Smoothing**: `@studio-freight/lenis`
* **WebGL/3D**: `three` (Raw Three.js for maximum performance control)
* **Icons**: `lucide-react`

## 🚀 Getting Started

To run ChainPulse locally in your own development environment:

### Prerequisites
Make sure you have Node.js installed (v18+ recommended).

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/Karankumar2403/AI-Crypto.git
   cd AI-Crypto
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## ⚙️ Webhook Configuration
The "Connect Wallet" button on the hero section currently triggers a data capture modal. Upon submission, it sends a `POST` request. 

To connect this to your own backend (e.g., Zapier, Make, or a custom API):
1. Open `src/components/Hero.jsx`
2. Locate the `handleSubmit` function (around line 14).
3. Replace the `https://webhook.site/placeholder-url` fetch target with your actual webhook URL.

---

<div align="center">
<i>"Visibility requires aggregation—every chain, wallet, and signal routed to one pane of glass."</i><br>
<b>Void-Tested / Battle-Ready</b>
</div>
