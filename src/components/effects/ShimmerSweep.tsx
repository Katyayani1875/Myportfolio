'use client'

import { useEffect, useState } from 'react'

export default function ShimmerSweep() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="fixed inset-0 z-[3] pointer-events-none overflow-hidden">
      {/* Primary diagonal shimmer */}
      <div
        className="absolute w-[200%] h-[200%] -top-1/2 -left-1/2"
        style={{
          background: `linear-gradient(
            -45deg,
            transparent 0%,
            transparent 42%,
            rgba(255, 255, 255, 0.008) 45%,
            rgba(255, 255, 255, 0.015) 50%,
            rgba(255, 255, 255, 0.008) 55%,
            transparent 58%,
            transparent 100%
          )`,
          animation: 'shimmerSweep 12s ease-in-out infinite',
        }}
      />

      {/* Secondary subtle shimmer - offset timing */}
      <div
        className="absolute w-[200%] h-[200%] -top-1/2 -left-1/2"
        style={{
          background: `linear-gradient(
            -45deg,
            transparent 0%,
            transparent 40%,
            rgba(255, 253, 250, 0.006) 48%,
            rgba(255, 253, 250, 0.01) 50%,
            rgba(255, 253, 250, 0.006) 52%,
            transparent 60%,
            transparent 100%
          )`,
          animation: 'shimmerSweep 15s ease-in-out 6s infinite',
        }}
      />

      <style jsx>{`
        @keyframes shimmerSweep {
          0%, 100% {
            transform: translateX(-50%) translateY(-50%) rotate(-45deg);
          }
          50% {
            transform: translateX(50%) translateY(50%) rotate(-45deg);
          }
        }
      `}</style>
    </div>
  )
}
