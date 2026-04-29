/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                // Primary - Apple Charcoal Blacks (#1c1c1e family)
                charcoal: {
                    DEFAULT: '#1c1c1e',
                    deep: '#0a0a0b',
                    light: '#2c2c2e',
                    muted: '#3a3a3c',
                    soft: '#48484a',
                    surface: '#1f1f21',
                },
                // Secondary - Platinum/Silver Whites - Enhanced Visibility
                platinum: {
                    DEFAULT: '#f5f5f7',
                    bright: '#ffffff',
                    pure: '#ffffff',
                    muted: '#e5e5ea',
                    dark: '#c7c7cc',
                    dim: '#a1a1a6',
                },
                // Accent - Subtle Silver tones with a touch of warmth
                silver: {
                    DEFAULT: '#c7c7cc',
                    light: '#d8d8dc',
                    dark: '#a1a1a6',
                    warm: '#cac5be',
                },
                // Premium accent for special highlights
                accent: {
                    DEFAULT: '#f5f5f7',
                    muted: '#98989d',
                    glow: 'rgba(245, 245, 247, 0.15)',
                },
            },
            fontFamily: {
                sans: ['var(--font-sora)', 'system-ui', '-apple-system', 'sans-serif'],
                display: ['var(--font-playfair)', 'Didot', 'Georgia', 'serif'],
                mono: ['var(--font-jetbrains)', 'Menlo', 'Monaco', 'monospace'],
            },
            fontSize: {
                'hero': ['clamp(3rem, 8vw, 6rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
                'display': ['clamp(2.5rem, 5vw, 4rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
                'heading': ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
            },
            letterSpacing: {
                'tightest': '-0.04em',
                'ultra-wide': '0.25em',
            },
            animation: {
                'fade-in': 'fadeIn 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards',
                'fade-in-up': 'fadeInUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards',
                'slide-up': 'slideUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards',
                'slide-down': 'slideDown 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards',
                'scale-in': 'scaleIn 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards',
                'blur-in': 'blurIn 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards',
                'shimmer': 'shimmer 8s ease-in-out infinite',
                'float': 'float 8s cubic-bezier(0.37, 0, 0.63, 1) infinite',
                'pulse-glow': 'pulseGlow 4s cubic-bezier(0.37, 0, 0.63, 1) infinite',
                'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                fadeInUp: {
                    '0%': { opacity: '0', transform: 'translateY(30px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(50px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                slideDown: {
                    '0%': { opacity: '0', transform: 'translateY(-30px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                scaleIn: {
                    '0%': { opacity: '0', transform: 'scale(0.95)' },
                    '100%': { opacity: '1', transform: 'scale(1)' },
                },
                blurIn: {
                    '0%': { opacity: '0', filter: 'blur(10px)' },
                    '100%': { opacity: '1', filter: 'blur(0)' },
                },
                shimmer: {
                    '0%': { transform: 'translateX(-100%) rotate(-45deg)' },
                    '50%': { transform: 'translateX(100%) rotate(-45deg)' },
                    '100%': { transform: 'translateX(100%) rotate(-45deg)' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
                    '25%': { transform: 'translateY(-12px) rotate(0.5deg)' },
                    '75%': { transform: 'translateY(8px) rotate(-0.5deg)' },
                },
                pulseGlow: {
                    '0%, 100%': { opacity: '0.3', transform: 'scale(1)' },
                    '50%': { opacity: '0.6', transform: 'scale(1.02)' },
                },
                pulseSoft: {
                    '0%, 100%': { opacity: '0.5' },
                    '50%': { opacity: '0.8' },
                },
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
            },
            boxShadow: {
                'glow-platinum': '0 0 60px -15px rgba(229, 229, 234, 0.2)',
                'glow-soft': '0 0 40px rgba(229, 229, 234, 0.08)',
                'elevated': '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                'glass': '0 8px 32px rgba(0, 0, 0, 0.2)',
            },
            borderRadius: {
                '2xl': '1rem',
                '3xl': '1.5rem',
                '4xl': '2rem',
            },
            transitionTimingFunction: {
                'premium': 'cubic-bezier(0.22, 1, 0.36, 1)',
                'smooth': 'cubic-bezier(0.37, 0, 0.63, 1)',
            },
        },
    },
    plugins: [],
}
