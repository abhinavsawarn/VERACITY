/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                bg: {
                    dark: '#0f172a',
                    card: 'rgba(30, 41, 59, 0.7)',
                },
                primary: {
                    DEFAULT: '#38bdf8', // Sky Blue
                    glow: 'rgba(56, 189, 248, 0.4)',
                },
                accent: {
                    DEFAULT: '#2dd4bf', // Teal
                },
                danger: {
                    DEFAULT: '#f87171',
                },
                text: {
                    main: '#f8fafc',
                    muted: '#94a3b8',
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            animation: {
                'fade-in': 'fadeIn 0.6s ease-out forwards',
                'pulse-glow': 'pulseGlow 3s infinite ease-in-out',
            },
            keyframes: {
                fadeIn: {
                    'from': { opacity: '0', transform: 'translateY(10px)' },
                    'to': { opacity: '1', transform: 'translateY(0)' },
                },
                pulseGlow: {
                    '0%, 100%': { boxShadow: '0 0 5px var(--color-primary-glow)' },
                    '50%': { boxShadow: '0 0 20px var(--color-primary-glow)' },
                }
            }
        },
    },
    plugins: [],
}
