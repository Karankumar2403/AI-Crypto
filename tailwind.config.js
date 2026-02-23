/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#080A06',
                card: '#0D110C',
                primary: '#C8F400',
                secondary: '#00FF87',
                textMain: '#EEFCE8',
            },
            fontFamily: {
                sans: ['Sora', 'sans-serif'],
                drama: ['Instrument Serif', 'serif'],
                mono: ['Fira Code', 'monospace']
            }
        },
    },
    plugins: [],
}
