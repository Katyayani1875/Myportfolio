'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [activeSection, setActiveSection] = useState('')
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)

            // Detect active section
            const sections = navLinks.map((link) => link.href.substring(1))
            for (const section of sections.reverse()) {
                const element = document.getElementById(section)
                if (element) {
                    const rect = element.getBoundingClientRect()
                    if (rect.top <= 150) {
                        setActiveSection(section)
                        break
                    }
                }
            }
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <motion.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-3' : 'py-4 sm:py-6'
                }`}
        >
            <nav className="max-w-7xl mx-auto px-4 sm:px-6">
                <div
                    className={`flex items-center justify-between transition-all duration-500 ${scrolled
                        ? 'bg-charcoal-light/80 backdrop-blur-md border border-platinum/10 rounded-2xl px-4 sm:px-6 py-3'
                        : ''
                        }`}
                >
                    {/* Logo */}
                    <a href="#" className="flex items-center gap-2 group">
                        <span className="font-display text-xl sm:text-2xl font-bold">
                            <span className="text-platinum group-hover:text-platinum-bright transition-colors">K</span>
                            <span className="text-platinum-dark">.</span>
                        </span>
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className={`relative px-3 lg:px-4 py-2 text-sm font-medium transition-colors duration-300 ${activeSection === link.href.substring(1)
                                    ? 'text-platinum'
                                    : 'text-platinum-dim hover:text-platinum'
                                    }`}
                            >
                                {link.name}
                                {activeSection === link.href.substring(1) && (
                                    <motion.span
                                        layoutId="activeIndicator"
                                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-platinum"
                                    />
                                )}
                            </a>
                        ))}
                    </div>

                    {/* CTA - Resume Button */}
                    <div className="flex items-center gap-3">
                        <a
                            href="/assets/resume/Katyayani_Mishra_resume_.pdf"
                            download
                            className="hidden sm:inline-flex items-center gap-2 px-4 lg:px-5 py-2 text-sm font-medium rounded-xl bg-platinum/10 text-platinum border border-platinum/20 hover:bg-platinum hover:text-charcoal-deep transition-all duration-300"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            Resume
                        </a>

                        {/* Mobile menu button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden w-10 h-10 rounded-xl bg-platinum/5 border border-platinum/10 flex items-center justify-center text-platinum"
                        >
                            {mobileMenuOpen ? (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <motion.div
                    initial={false}
                    animate={{
                        height: mobileMenuOpen ? 'auto' : 0,
                        opacity: mobileMenuOpen ? 1 : 0
                    }}
                    className="md:hidden overflow-hidden"
                >
                    <div className="mt-3 bg-charcoal-light/95 backdrop-blur-md border border-platinum/10 rounded-2xl p-4 space-y-1">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeSection === link.href.substring(1)
                                    ? 'text-platinum bg-platinum/10'
                                    : 'text-platinum-dim hover:text-platinum hover:bg-platinum/5'
                                    }`}
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href="/assets/resume/Katyayani_Mishra_resume_.pdf"
                            download
                            className="flex items-center justify-center gap-2 mt-3 px-4 py-3 text-sm font-medium rounded-xl bg-platinum text-charcoal-deep"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            Download Resume
                        </a>
                    </div>
                </motion.div>
            </nav>
        </motion.header>
    )
}
