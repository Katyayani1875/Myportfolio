'use client'

import { useEffect, useRef, useCallback } from 'react'

interface Particle {
    x: number
    y: number
    baseX: number
    baseY: number
    size: number
    opacity: number
    pulseOffset: number
}

export default function ParticleGrid() {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const particlesRef = useRef<Particle[]>([])
    const mouseRef = useRef({ x: -1000, y: -1000 })
    const animationFrameRef = useRef<number>()

    const initParticles = useCallback((canvas: HTMLCanvasElement) => {
        const spacing = 50
        const particles: Particle[] = []
        const cols = Math.ceil(canvas.width / spacing)
        const rows = Math.ceil(canvas.height / spacing)

        for (let i = 0; i <= cols; i++) {
            for (let j = 0; j <= rows; j++) {
                const x = i * spacing
                const y = j * spacing
                particles.push({
                    x,
                    y,
                    baseX: x,
                    baseY: y,
                    size: 1.5,
                    opacity: 0.15 + Math.random() * 0.1,
                    pulseOffset: Math.random() * Math.PI * 2,
                })
            }
        }
        particlesRef.current = particles
    }, [])

    const animate = useCallback((time: number) => {
        const canvas = canvasRef.current
        const ctx = canvas?.getContext('2d')
        if (!canvas || !ctx) return

        ctx.clearRect(0, 0, canvas.width, canvas.height)
        const particles = particlesRef.current
        const mouse = mouseRef.current

        particles.forEach((particle) => {
            const dx = mouse.x - particle.baseX
            const dy = mouse.y - particle.baseY
            const distance = Math.sqrt(dx * dx + dy * dy)
            const maxDistance = 200

            // Mouse repulsion effect
            if (distance < maxDistance) {
                const force = (1 - distance / maxDistance) * 30
                const angle = Math.atan2(dy, dx)
                particle.x = particle.baseX - Math.cos(angle) * force
                particle.y = particle.baseY - Math.sin(angle) * force
            } else {
                // Return to base position
                particle.x += (particle.baseX - particle.x) * 0.1
                particle.y += (particle.baseY - particle.y) * 0.1
            }

            // Pulsing opacity
            const pulse = Math.sin(time * 0.002 + particle.pulseOffset) * 0.1
            const currentOpacity = particle.opacity + pulse

            // Draw glow
            const gradient = ctx.createRadialGradient(
                particle.x, particle.y, 0,
                particle.x, particle.y, particle.size * 4
            )

            // Teal/Blue color based on distance from mouse
            const intensity = distance < maxDistance ? 1 - distance / maxDistance : 0
            const r = Math.floor(45 + intensity * 14)
            const g = Math.floor(212 - intensity * 80)
            const b = Math.floor(191 + intensity * 55)

            gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${currentOpacity * 0.8})`)
            gradient.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${currentOpacity * 0.3})`)
            gradient.addColorStop(1, 'rgba(45, 212, 191, 0)')

            ctx.beginPath()
            ctx.arc(particle.x, particle.y, particle.size * 3, 0, Math.PI * 2)
            ctx.fillStyle = gradient
            ctx.fill()

            // Draw core
            ctx.beginPath()
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${currentOpacity})`
            ctx.fill()
        })

        // Draw connections near mouse
        for (let i = 0; i < particles.length; i++) {
            const p1 = particles[i]
            const d1 = Math.sqrt((mouse.x - p1.x) ** 2 + (mouse.y - p1.y) ** 2)

            if (d1 < 150) {
                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j]
                    const d2 = Math.sqrt((mouse.x - p2.x) ** 2 + (mouse.y - p2.y) ** 2)

                    if (d2 < 150) {
                        const pDist = Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2)
                        if (pDist < 80) {
                            ctx.beginPath()
                            ctx.moveTo(p1.x, p1.y)
                            ctx.lineTo(p2.x, p2.y)
                            const lineOpacity = (1 - pDist / 80) * 0.3
                            ctx.strokeStyle = `rgba(45, 212, 191, ${lineOpacity})`
                            ctx.lineWidth = 0.5
                            ctx.stroke()
                        }
                    }
                }
            }
        }

        animationFrameRef.current = requestAnimationFrame(animate)
    }, [])

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const handleResize = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
            initParticles(canvas)
        }

        const handleMouseMove = (e: MouseEvent) => {
            mouseRef.current = { x: e.clientX, y: e.clientY }
        }

        const handleMouseLeave = () => {
            mouseRef.current = { x: -1000, y: -1000 }
        }

        handleResize()
        window.addEventListener('resize', handleResize)
        window.addEventListener('mousemove', handleMouseMove)
        document.body.addEventListener('mouseleave', handleMouseLeave)

        const frame = requestAnimationFrame(animate)

        return () => {
            window.removeEventListener('resize', handleResize)
            window.removeEventListener('mousemove', handleMouseMove)
            document.body.removeEventListener('mouseleave', handleMouseLeave)
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current)
            }
            cancelAnimationFrame(frame)
        }
    }, [animate, initParticles])

    return (
        <canvas
            ref={canvasRef}
            className="pointer-events-none fixed inset-0 z-[1]"
        />
    )
}
