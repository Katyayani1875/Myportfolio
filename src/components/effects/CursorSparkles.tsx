'use client'

import { useEffect, useRef } from 'react'

interface Particle {
    x: number
    y: number
    baseX: number
    baseY: number
    size: number
    opacity: number
}

export default function CursorSparkles() {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const mouseRef = useRef({ x: -1000, y: -1000 })
    const particlesRef = useRef<Particle[]>([])
    const animationRef = useRef<number>()

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        // Platinum color
        const platinumColor = '229, 229, 234' // #e5e5ea

        const resize = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
            initParticles()
        }

        // Initialize particles in a grid pattern
        const initParticles = () => {
            particlesRef.current = []
            const spacing = 40 // Distance between particles
            const cols = Math.ceil(canvas.width / spacing) + 1
            const rows = Math.ceil(canvas.height / spacing) + 1

            for (let i = 0; i < cols; i++) {
                for (let j = 0; j < rows; j++) {
                    particlesRef.current.push({
                        x: i * spacing,
                        y: j * spacing,
                        baseX: i * spacing,
                        baseY: j * spacing,
                        size: 1,
                        opacity: 0.03, // Very subtle base opacity
                    })
                }
            }
        }

        resize()
        window.addEventListener('resize', resize)

        const handleMouseMove = (e: MouseEvent) => {
            mouseRef.current = { x: e.clientX, y: e.clientY }
        }

        const handleMouseLeave = () => {
            mouseRef.current = { x: -1000, y: -1000 }
        }

        window.addEventListener('mousemove', handleMouseMove)
        document.addEventListener('mouseleave', handleMouseLeave)

        const animate = () => {
            if (!ctx || !canvas) return

            // Clear canvas
            ctx.clearRect(0, 0, canvas.width, canvas.height)

            const { x: mouseX, y: mouseY } = mouseRef.current
            const interactionRadius = 120 // Pixels around cursor
            const baseOpacity = 0.03

            // Update and draw particles
            particlesRef.current.forEach((particle) => {
                const dx = mouseX - particle.baseX
                const dy = mouseY - particle.baseY
                const distance = Math.sqrt(dx * dx + dy * dy)

                if (distance < interactionRadius) {
                    // Calculate force (1.0 = at cursor, 0.0 = at edge of radius)
                    const force = (interactionRadius - distance) / interactionRadius

                    // Calculate angle from particle to cursor
                    const angle = Math.atan2(dy, dx)

                    // Push particle AWAY from cursor (repulsion)
                    const pushX = Math.cos(angle) * force * 25
                    const pushY = Math.sin(angle) * force * 25

                    // Smooth movement toward pushed position
                    particle.x += (particle.baseX - pushX - particle.x) * 0.1
                    particle.y += (particle.baseY - pushY - particle.y) * 0.1

                    // Make closer particles BRIGHTER and BIGGER
                    particle.opacity = baseOpacity + force * 0.5
                    particle.size = 1 + force * 2
                } else {
                    // Smoothly return to home position (spring-back)
                    particle.x += (particle.baseX - particle.x) * 0.05
                    particle.y += (particle.baseY - particle.y) * 0.05

                    // Fade back to default opacity/size
                    particle.opacity += (baseOpacity - particle.opacity) * 0.03
                    particle.size += (1 - particle.size) * 0.03
                }

                // Draw particle
                ctx.beginPath()
                ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
                ctx.fillStyle = `rgba(${platinumColor}, ${particle.opacity})`
                ctx.fill()
            })

            // Mouse glow aura
            if (mouseX > 0 && mouseY > 0) {
                const gradient = ctx.createRadialGradient(
                    mouseX, mouseY, 0,       // Center at cursor
                    mouseX, mouseY, 200      // 200px radius
                )
                gradient.addColorStop(0, 'rgba(229, 229, 234, 0.12)')    // Bright center
                gradient.addColorStop(0.4, 'rgba(229, 229, 234, 0.04)')  // Fade mid
                gradient.addColorStop(1, 'transparent')                   // Invisible edge

                ctx.beginPath()
                ctx.arc(mouseX, mouseY, 200, 0, Math.PI * 2)
                ctx.fillStyle = gradient
                ctx.fill()
            }

            animationRef.current = requestAnimationFrame(animate)
        }

        animate()

        return () => {
            window.removeEventListener('resize', resize)
            window.removeEventListener('mousemove', handleMouseMove)
            document.removeEventListener('mouseleave', handleMouseLeave)
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current)
            }
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 z-[3] pointer-events-none"
        />
    )
}
