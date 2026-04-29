'use client'

import { useEffect, useRef } from 'react'

interface Sparkle {
    x: number
    y: number
    size: number
    opacity: number
    speed: number
    twinkleSpeed: number
    twinkleOffset: number
    drift: number
}

export default function FloatingSparkles() {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const sparklesRef = useRef<Sparkle[]>([])
    const animationFrameRef = useRef<number>()

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        const initSparkles = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight

            const sparkles: Sparkle[] = []
            for (let i = 0; i < 15; i++) {
                sparkles.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    size: 2 + Math.random() * 3,
                    opacity: 0,
                    speed: 0.2 + Math.random() * 0.3,
                    twinkleSpeed: 0.02 + Math.random() * 0.03,
                    twinkleOffset: Math.random() * Math.PI * 2,
                    drift: (Math.random() - 0.5) * 0.5,
                })
            }
            sparklesRef.current = sparkles
        }

        const animate = (time: number) => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)

            sparklesRef.current.forEach((sparkle) => {
                // Twinkle effect
                sparkle.opacity = (Math.sin(time * sparkle.twinkleSpeed + sparkle.twinkleOffset) + 1) / 2

                // Float upward
                sparkle.y -= sparkle.speed
                sparkle.x += sparkle.drift + Math.sin(time * 0.001 + sparkle.twinkleOffset) * 0.3

                // Reset when off screen
                if (sparkle.y < -20) {
                    sparkle.y = canvas.height + 20
                    sparkle.x = Math.random() * canvas.width
                }
                if (sparkle.x < -20) sparkle.x = canvas.width + 20
                if (sparkle.x > canvas.width + 20) sparkle.x = -20

                // Draw sparkle with 4-pointed star shape
                const drawSparkle = (x: number, y: number, size: number, alpha: number) => {
                    ctx.save()
                    ctx.translate(x, y)
                    ctx.rotate(time * 0.001)

                    // Glow
                    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 3)
                    glow.addColorStop(0, `rgba(96, 165, 250, ${alpha * 0.6})`)
                    glow.addColorStop(0.5, `rgba(59, 130, 246, ${alpha * 0.2})`)
                    glow.addColorStop(1, 'rgba(59, 130, 246, 0)')

                    ctx.beginPath()
                    ctx.arc(0, 0, size * 3, 0, Math.PI * 2)
                    ctx.fillStyle = glow
                    ctx.fill()

                    // 4-pointed star
                    ctx.beginPath()
                    for (let i = 0; i < 4; i++) {
                        const angle = (i * Math.PI) / 2
                        const outerX = Math.cos(angle) * size
                        const outerY = Math.sin(angle) * size
                        const innerAngle = angle + Math.PI / 4
                        const innerX = Math.cos(innerAngle) * size * 0.3
                        const innerY = Math.sin(innerAngle) * size * 0.3

                        if (i === 0) {
                            ctx.moveTo(outerX, outerY)
                        } else {
                            ctx.lineTo(outerX, outerY)
                        }
                        ctx.lineTo(innerX, innerY)
                    }
                    ctx.closePath()
                    ctx.fillStyle = `rgba(147, 197, 253, ${alpha})`
                    ctx.fill()

                    // Core
                    ctx.beginPath()
                    ctx.arc(0, 0, size * 0.3, 0, Math.PI * 2)
                    ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`
                    ctx.fill()

                    ctx.restore()
                }

                drawSparkle(sparkle.x, sparkle.y, sparkle.size, sparkle.opacity)
            })

            animationFrameRef.current = requestAnimationFrame(animate)
        }

        initSparkles()
        window.addEventListener('resize', initSparkles)
        animationFrameRef.current = requestAnimationFrame(animate)

        return () => {
            window.removeEventListener('resize', initSparkles)
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current)
            }
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            className="pointer-events-none fixed inset-0 z-[3]"
        />
    )
}
