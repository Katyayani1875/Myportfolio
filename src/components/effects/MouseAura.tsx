'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function MouseAura() {
    const [isVisible, setIsVisible] = useState(false)

    // Raw mouse position
    const mouseX = useMotionValue(-100)
    const mouseY = useMotionValue(-100)

    // Smoothed position with spring physics
    const springConfig = { damping: 25, stiffness: 150 }
    const smoothX = useSpring(mouseX, springConfig)
    const smoothY = useSpring(mouseY, springConfig)

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX)
            mouseY.set(e.clientY)
            if (!isVisible) setIsVisible(true)
        }

        const handleMouseLeave = () => {
            setIsVisible(false)
        }

        window.addEventListener('mousemove', handleMouseMove)
        document.body.addEventListener('mouseleave', handleMouseLeave)

        return () => {
            window.removeEventListener('mousemove', handleMouseMove)
            document.body.removeEventListener('mouseleave', handleMouseLeave)
        }
    }, [mouseX, mouseY, isVisible])

    return (
        <motion.div
            className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: isVisible ? 1 : 0 }}
            transition={{ duration: 0.3 }}
        >
            {/* Primary soft glow */}
            <motion.div
                className="absolute rounded-full"
                style={{
                    x: smoothX,
                    y: smoothY,
                    width: 400,
                    height: 400,
                    marginLeft: -200,
                    marginTop: -200,
                    background: `radial-gradient(circle, rgba(245, 245, 247, 0.06) 0%, rgba(245, 245, 247, 0.02) 40%, transparent 70%)`,
                }}
            />

            {/* Secondary subtle inner glow */}
            <motion.div
                className="absolute rounded-full"
                style={{
                    x: smoothX,
                    y: smoothY,
                    width: 200,
                    height: 200,
                    marginLeft: -100,
                    marginTop: -100,
                    background: `radial-gradient(circle, rgba(255, 255, 255, 0.04) 0%, transparent 70%)`,
                }}
            />

            {/* Tiny bright center dot */}
            <motion.div
                className="absolute rounded-full"
                style={{
                    x: smoothX,
                    y: smoothY,
                    width: 8,
                    height: 8,
                    marginLeft: -4,
                    marginTop: -4,
                    background: `radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 100%)`,
                }}
            />
        </motion.div>
    )
}
