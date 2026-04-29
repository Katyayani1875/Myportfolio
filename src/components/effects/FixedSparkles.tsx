'use client'

import { useEffect, useRef } from 'react'

export default function FixedSparkles() {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        // Set canvas size
        const resize = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
        }
        resize()
        window.addEventListener('resize', resize)

        // 15 fixed-position sparkles
        const sparkles = Array.from({ length: 15 }, () => ({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            size: 1 + Math.random() * 2,
            phase: Math.random() * Math.PI * 2,
            speed: 0.005 + Math.random() * 0.01, // Very slow pulse
        }))

        let animationId: number

        const animate = (time: number) => {
            animationId = requestAnimationFrame(animate)
            ctx.clearRect(0, 0, canvas.width, canvas.height)

            sparkles.forEach((sparkle) => {
                // Gentle pulsing/shimmer animation
                const pulse = (Math.sin(time * sparkle.speed + sparkle.phase) + 1) / 2
                const alpha = 0.2 + pulse * 0.4
                const size = sparkle.size * (0.8 + pulse * 0.4)

                // Draw sparkle glow
                const gradient = ctx.createRadialGradient(
                    sparkle.x, sparkle.y, 0,
                    sparkle.x, sparkle.y, size * 4
                )
                gradient.addColorStop(0, `rgba(255, 253, 250, ${alpha})`)
                gradient.addColorStop(0.5, `rgba(255, 253, 250, ${alpha * 0.3})`)
                gradient.addColorStop(1, 'rgba(255, 253, 250, 0)')

                ctx.beginPath()
                ctx.arc(sparkle.x, sparkle.y, size * 4, 0, Math.PI * 2)
                ctx.fillStyle = gradient
                ctx.fill()

                // Draw sparkle core
                ctx.beginPath()
                ctx.arc(sparkle.x, sparkle.y, size * 0.5, 0, Math.PI * 2)
                ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 1.2})`
                ctx.fill()
            })
        }

        animationId = requestAnimationFrame(animate)

        return () => {
            window.removeEventListener('resize', resize)
            cancelAnimationFrame(animationId)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 z-[2] pointer-events-none"
        />
    )
}
