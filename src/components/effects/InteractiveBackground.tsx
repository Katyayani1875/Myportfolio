'use client'

import dynamic from 'next/dynamic'

// Dynamic imports for client-side only components
const ShimmerSweep = dynamic(() => import('./ShimmerSweep'), {
    ssr: false,
    loading: () => null
})

const MouseAura = dynamic(() => import('./MouseAura'), {
    ssr: false,
    loading: () => null
})

const CursorSparkles = dynamic(() => import('./CursorSparkles'), {
    ssr: false,
    loading: () => null
})

export default function InteractiveBackground() {
    return (
        <>
            {/* Charcoal base background #1c1c1e */}
            <div
                className="fixed inset-0 z-0"
                style={{
                    backgroundColor: '#1c1c1e',
                }}
            />

            {/* Mouse aura spotlight */}
            <MouseAura />

            {/* Platinum sparkles around cursor */}
            <CursorSparkles />

            {/* Diagonal shimmer sweep */}
            <ShimmerSweep />

            {/* Subtle vignette */}
            <div
                className="fixed inset-0 z-[4] pointer-events-none"
                style={{
                    background: 'radial-gradient(ellipse at center, transparent 50%, rgba(28, 28, 30, 0.4) 100%)',
                }}
            />
        </>
    )
}
