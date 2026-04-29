'use client'

import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import Image from 'next/image'
import { useRef, useState, useEffect } from 'react'

// Magnetic button component
function MagneticButton({ children, href, className }: { children: React.ReactNode; href: string; className: string }) {
    const ref = useRef<HTMLAnchorElement>(null)
    const x = useMotionValue(0)
    const y = useMotionValue(0)
    const springX = useSpring(x, { stiffness: 150, damping: 15 })
    const springY = useSpring(y, { stiffness: 150, damping: 15 })

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!ref.current) return
        const rect = ref.current.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        x.set((e.clientX - centerX) * 0.3)
        y.set((e.clientY - centerY) * 0.3)
    }

    const handleMouseLeave = () => {
        x.set(0)
        y.set(0)
    }

    return (
        <motion.a
            ref={ref}
            href={href}
            style={{ x: springX, y: springY }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={className}
        >
            {children}
        </motion.a>
    )
}

// 3D Tilt Image component
function TiltImage() {
    const ref = useRef<HTMLDivElement>(null)
    const [isHovered, setIsHovered] = useState(false)
    const rotateX = useMotionValue(0)
    const rotateY = useMotionValue(0)
    const springRotateX = useSpring(rotateX, { stiffness: 100, damping: 20 })
    const springRotateY = useSpring(rotateY, { stiffness: 100, damping: 20 })

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!ref.current) return
        const rect = ref.current.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        rotateX.set((e.clientY - centerY) * -0.05)
        rotateY.set((e.clientX - centerX) * 0.05)
    }

    const handleMouseLeave = () => {
        rotateX.set(0)
        rotateY.set(0)
        setIsHovered(false)
    }

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX: springRotateX,
                rotateY: springRotateY,
                transformStyle: 'preserve-3d',
                perspective: 1000,
            }}
            className="relative max-w-xs sm:max-w-sm mx-auto lg:max-w-md cursor-pointer"
        >
            {/* Animated gradient border */}
            <motion.div
                animate={{
                    background: [
                        'linear-gradient(0deg, rgba(229,228,226,0.3), transparent, rgba(229,228,226,0.3))',
                        'linear-gradient(90deg, rgba(229,228,226,0.3), transparent, rgba(229,228,226,0.3))',
                        'linear-gradient(180deg, rgba(229,228,226,0.3), transparent, rgba(229,228,226,0.3))',
                        'linear-gradient(270deg, rgba(229,228,226,0.3), transparent, rgba(229,228,226,0.3))',
                        'linear-gradient(360deg, rgba(229,228,226,0.3), transparent, rgba(229,228,226,0.3))',
                    ]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-[2px] rounded-2xl blur-sm"
            />

            {/* Image container */}
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-platinum/20 bg-charcoal-light">
                <Image
                    src="/assets/images/profile.jpg"
                    alt="Katyayani Mishra"
                    fill
                    className="object-cover"
                    priority
                />

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep/90 via-charcoal-deep/20 to-transparent" />

                {/* Shine effect on hover */}
                <motion.div
                    animate={isHovered ? { x: ['0%', '200%'] } : {}}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full"
                    style={{ transform: 'skewX(-20deg)' }}
                />

                {/* Floating elements inside image */}
                {/* <motion.div
                    animate={{ y: [-5, 5, -5] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute bottom-6 left-6 right-6"
                >
                    <div className="bg-charcoal-deep/80 backdrop-blur-xl border border-platinum/10 rounded-xl px-4 py-3">
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="text-platinum font-medium text-sm">Open to Work</div>
                                <div className="text-platinum-dim text-xs mt-0.5">Full-time & Freelance</div>
                            </div>
                            <div className="relative">
                                <span className="flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-400" />
                                </span>
                            </div>
                        </div>
                    </div>
                </motion.div> */}
            </div>

            {/* Decorative elements */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-4 -right-4 w-24 h-24 border border-platinum/10 rounded-full"
            />
            <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                className="absolute -bottom-6 -left-6 w-32 h-32 border border-dashed border-platinum/10 rounded-full"
            />
        </motion.div>
    )
}

// Typewriter effect with blinking cursor
function TypewriterText({
    text,
    className,
    startDelay = 0.5,
    typingSpeed = 0.08,
    showCursor = true
}: {
    text: string;
    className?: string;
    startDelay?: number;
    typingSpeed?: number;
    showCursor?: boolean;
}) {
    const [displayedText, setDisplayedText] = useState('')
    const [isTyping, setIsTyping] = useState(false)
    const [showCursorBlink, setShowCursorBlink] = useState(true)

    useEffect(() => {
        const startTimeout = setTimeout(() => {
            setIsTyping(true)
            let currentIndex = 0

            const typeInterval = setInterval(() => {
                if (currentIndex < text.length) {
                    setDisplayedText(text.slice(0, currentIndex + 1))
                    currentIndex++
                } else {
                    clearInterval(typeInterval)
                    setIsTyping(false)
                    // Keep cursor blinking for a moment, then hide
                    setTimeout(() => setShowCursorBlink(false), 2000)
                }
            }, typingSpeed * 1000)

            return () => clearInterval(typeInterval)
        }, startDelay * 1000)

        return () => clearTimeout(startTimeout)
    }, [text, startDelay, typingSpeed])

    return (
        <span className={className}>
            {displayedText}
            {showCursor && showCursorBlink && (
                <motion.span
                    animate={{ opacity: isTyping ? 1 : [1, 0, 1] }}
                    transition={{
                        duration: isTyping ? 0 : 0.8,
                        repeat: isTyping ? 0 : Infinity,
                        ease: 'linear'
                    }}
                    className="inline-block w-[3px] h-[0.9em] bg-current ml-1 align-middle"
                />
            )}
        </span>
    )
}

// Smooth reveal text (for secondary text)
function RevealText({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
    return (
        <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.6, ease: [0.6, 0.01, 0.05, 0.95] }}
            className={className}
        >
            {text}
        </motion.span>
    )
}

export default function Hero() {
    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center overflow-hidden"
        >
            {/* Ambient gradient orbs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    animate={{
                        x: [0, 50, 0],
                        y: [0, -30, 0],
                        scale: [1, 1.1, 1],
                    }}
                    transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 bg-gradient-radial from-platinum/5 to-transparent rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        x: [0, -30, 0],
                        y: [0, 40, 0],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-gradient-radial from-platinum/3 to-transparent rounded-full blur-3xl"
                />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-32 w-full relative z-10">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                    {/* Left Column - Text Content */}
                    <div className="order-2 lg:order-1 text-center lg:text-left">
                        {/* Eyebrow with typing effect */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="mb-6 sm:mb-8 flex items-center gap-3 justify-center lg:justify-start"
                        >
                            <motion.span
                                initial={{ width: 0 }}
                                animate={{ width: 32 }}
                                transition={{ duration: 0.8, delay: 0.5 }}
                                className="h-px bg-gradient-to-r from-transparent to-platinum-dim"
                            />
                            <span className="text-[0.6875rem] sm:text-[0.75rem] font-medium text-platinum-dim uppercase tracking-[0.2em]">
                                Available for work
                            </span>
                            <motion.span
                                animate={{ opacity: [0.4, 1, 0.4] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.6)]"
                            />
                        </motion.div>

                        {/* Main Headline with letter animation */}
                        <div className="mb-6">
                            <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
                                <span className="text-platinum">Hi, I'm </span>
                                <span className="relative inline-block">
                                    <TypewriterText
                                        text="Katyayani"
                                        className="bg-gradient-to-r from-white via-platinum to-platinum-dark bg-clip-text text-transparent"
                                        startDelay={0.5}
                                        typingSpeed={0.1}
                                    />
                                    {/* Underline animation */}
                                    <motion.span
                                        initial={{ scaleX: 0 }}
                                        animate={{ scaleX: 1 }}
                                        transition={{ delay: 1.2, duration: 0.8, ease: [0.6, 0.01, 0.05, 0.95] }}
                                        className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-platinum/0 via-platinum/50 to-platinum/0 origin-left"
                                    />
                                </span>
                                <br />
                                <TypewriterText text="Mishra" className="text-platinum" startDelay={1.5} typingSpeed={0.1} showCursor={false} />
                                <br />
                                <motion.span
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 2.5, duration: 0.8 }}
                                    className="text-platinum-dark italic font-normal"
                                >
                                    Software Engineer
                                </motion.span>
                            </h1>
                        </div>

                        {/* Description with fade-in lines */}
                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.8 }}
                            className="text-[0.9375rem] sm:text-[1.0625rem] leading-[1.7] text-platinum-dim max-w-[480px] mb-8 sm:mb-10 mx-auto lg:mx-0"
                        >
                            I build secure, scalable web applications with a focus on Generative AI,
                            MERN systems, cloud deployments, and clean full-stack engineering.
                        </motion.p>

                        {/* Magnetic CTAs */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 1 }}
                            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start"
                        >
                            <MagneticButton
                                href="#projects"
                                className="group inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl bg-gradient-to-r from-platinum-bright to-platinum text-charcoal-deep text-[0.875rem] sm:text-[0.9375rem] font-medium transition-shadow hover:shadow-[0_10px_40px_rgba(229,228,226,0.3)]"
                            >
                                See My Work
                                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </MagneticButton>
                            <MagneticButton
                                href="#contact"
                                className="group inline-flex items-center justify-center px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl border border-platinum/20 text-platinum text-[0.875rem] sm:text-[0.9375rem] font-medium transition-all hover:border-platinum/40 hover:bg-platinum/5"
                            >
                                Hire Me
                                <motion.span
                                    animate={{ x: [0, 4, 0] }}
                                    transition={{ duration: 1.5, repeat: Infinity }}
                                    className="ml-2"
                                >
                                    &rarr;
                                </motion.span>
                            </MagneticButton>
                        </motion.div>

                        {/* Social Links with stagger */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.8, delay: 1.4 }}
                            className="flex gap-3 mt-10 justify-center lg:justify-start"
                        >
                            {[
                                { href: 'https://github.com/Katyayani1875', icon: 'github' },
                                { href: 'https://linkedin.com/in/katyayanim12', icon: 'linkedin' },
                                { href: 'mailto:mishrakatyayani03@gmail.com', icon: 'email' },
                            ].map((social, i) => (
                                <motion.a
                                    key={social.icon}
                                    href={social.href}
                                    target={social.icon !== 'email' ? '_blank' : undefined}
                                    rel={social.icon !== 'email' ? 'noopener noreferrer' : undefined}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 1.5 + i * 0.1 }}
                                    whileHover={{ y: -3, scale: 1.1 }}
                                    className="w-10 h-10 rounded-xl bg-charcoal-light/50 border border-platinum/10 flex items-center justify-center text-platinum-dark hover:text-platinum hover:border-platinum/25 transition-colors"
                                >
                                    {social.icon === 'github' && (
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                                        </svg>
                                    )}
                                    {social.icon === 'linkedin' && (
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                        </svg>
                                    )}
                                    {social.icon === 'email' && (
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    )}
                                </motion.a>
                            ))}
                        </motion.div>
                    </div>

                    {/* Right Column - 3D Tilt Image */}
                    <div className="order-1 lg:order-2">
                        <TiltImage />
                    </div>
                </div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.5, duration: 1 }}
                className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 hidden sm:block"
            >
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                    className="w-5 h-8 rounded-full border border-platinum/20 flex justify-center pt-1.5"
                >
                    <motion.div
                        animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
                        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                        className="w-1 h-2 rounded-full bg-platinum/40"
                    />
                </motion.div>
            </motion.div>
        </section>
    )
}
