'use client'

import { useEffect, useState } from 'react'

export default function MouseSpotlight() {
    const [mousePosition, setMousePosition] = useState({ x: -1000, y: -1000 })
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY })
            if (!isVisible) setIsVisible(true)
        }

        const handleMouseLeave = () => setIsVisible(false)

        window.addEventListener('mousemove', handleMouseMove)
        document.body.addEventListener('mouseleave', handleMouseLeave)

        return () => {
            window.removeEventListener('mousemove', handleMouseMove)
            document.body.removeEventListener('mouseleave', handleMouseLeave)
        }
    }, [isVisible])

    return (
        <>
            {/* Primary teal spotlight */}
            <div
                className="pointer-events-none fixed inset-0 z-[4] transition-opacity duration-700"
                style={{
                    opacity: isVisible ? 1 : 0,
                    background: `radial-gradient(
            600px circle at ${mousePosition.x}px ${mousePosition.y}px,
            rgba(45, 212, 191, 0.04),
            transparent 40%
          )`,
                }}
            />

            {/* Secondary blue halo */}
            <div
                className="pointer-events-none fixed inset-0 z-[4] transition-opacity duration-500"
                style={{
                    opacity: isVisible ? 1 : 0,
                    background: `radial-gradient(
            400px circle at ${mousePosition.x}px ${mousePosition.y}px,
            rgba(59, 130, 246, 0.03),
            transparent 50%
          )`,
                }}
            />

            {/* Inner bright core */}
            <div
                className="pointer-events-none fixed inset-0 z-[5] transition-opacity duration-300"
                style={{
                    opacity: isVisible ? 1 : 0,
                    background: `radial-gradient(
            150px circle at ${mousePosition.x}px ${mousePosition.y}px,
            rgba(250, 248, 245, 0.03),
            transparent 70%
          )`,
                }}
            />
        </>
    )
}
