'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, ReactNode } from 'react'

interface ScrollFadeProps {
    children: ReactNode
    className?: string
}

// Section wrapper with fade effects
export function ScrollFadeSection({ children, className = '' }: ScrollFadeProps) {
    const ref = useRef<HTMLDivElement>(null)

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    })

    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.3])

    return (
        <motion.div
            ref={ref}
            style={{ opacity }}
            className={className}
        >
            {children}
        </motion.div>
    )
}

// Card that fades OUT when scrolling past (like Apple style)
export function ScrollFadeCard({ children, className = '' }: ScrollFadeProps) {
    const ref = useRef<HTMLDivElement>(null)

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start 0.9", "start 0.1"]
    })

    // Fade out as card scrolls toward top of viewport
    const opacity = useTransform(scrollYProgress, [0, 0.6, 1], [0, 1, 0.2])
    const scale = useTransform(scrollYProgress, [0, 0.6, 1], [0.95, 1, 0.98])
    const y = useTransform(scrollYProgress, [0, 0.6, 1], [30, 0, -10])

    return (
        <motion.div
            ref={ref}
            style={{ opacity, scale, y }}
            className={className}
        >
            {children}
        </motion.div>
    )
}

// Fade up animation for elements entering viewport
export function FadeUp({ children, className = '', delay = 0 }: ScrollFadeProps & { delay?: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
            className={className}
        >
            {children}
        </motion.div>
    )
}

// Stagger children animation
export function StaggerContainer({ children, className = '' }: ScrollFadeProps) {
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.08 } }
            }}
            className={className}
        >
            {children}
        </motion.div>
    )
}

export function StaggerItem({ children, className = '' }: ScrollFadeProps) {
    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
                }
            }}
            className={className}
        >
            {children}
        </motion.div>
    )
}
