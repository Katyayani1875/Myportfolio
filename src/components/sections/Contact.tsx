'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { ScrollFadeSection, FadeUp } from '../effects/ScrollAnimations'

const contactInfo = [
    {
        type: 'Email',
        value: 'mishrakatyayani03@gmail.com',
        href: 'mailto:mishrakatyayani03@gmail.com',
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
        ),
    },
    {
        type: 'LinkedIn',
        value: 'linkedin.com/in/katyayanim12',
        href: 'https://linkedin.com/in/katyayanim12',
        icon: (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
        ),
    },
    {
        type: 'GitHub',
        value: 'github.com/katyayanim12',
        href: 'https://github.com/katyayanim12',
        icon: (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
            </svg>
        ),
    },
    {
        type: 'Phone',
        value: '+91 8127435173',
        href: 'tel:+918127435173',
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
        ),
    },
]

export default function Contact() {
    const [formState, setFormState] = useState<'idle' | 'sending' | 'sent'>('idle')
    const [formData, setFormData] = useState({ name: '', email: '', message: '' })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setFormState('sending')
        setTimeout(() => {
            setFormState('sent')
            setFormData({ name: '', email: '', message: '' })
            setTimeout(() => setFormState('idle'), 3000)
        }, 1500)
    }

    return (
        <section id="contact" className="relative py-16 sm:py-24 overflow-hidden">
            <ScrollFadeSection className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* Header */}
                <FadeUp className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
                    <span className="section-label">Contact</span>
                    <h2 className="section-title">
                        Get In <span className="text-gradient">Touch</span>
                    </h2>
                    <p className="section-subtitle mx-auto font-light">
                        Open to opportunities, collaborations, or just a friendly conversation.
                    </p>
                </FadeUp>

                <div className="grid lg:grid-cols-5 gap-6 sm:gap-8 max-w-5xl mx-auto">
                    {/* Contact Info */}
                    <FadeUp delay={0.1} className="lg:col-span-2 space-y-3">
                        {/* Availability */}
                        <div className="bg-charcoal-light/60 backdrop-blur-sm border border-platinum/10 rounded-2xl p-4">
                            <div className="flex items-center gap-3">
                                <div className="relative flex h-2.5 w-2.5">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
                                </div>
                                <div>
                                    <span className="text-platinum text-sm font-medium">Open to Opportunities</span>
                                    <p className="text-platinum-dark text-xs font-light">Full-time, Internships, Freelance</p>
                                </div>
                            </div>
                        </div>

                        {/* Contact Links */}
                        {contactInfo.map((item, index) => (
                            <FadeUp key={item.type} delay={0.15 + index * 0.05}>
                                <a
                                    href={item.href}
                                    target={item.type !== 'Email' && item.type !== 'Phone' ? '_blank' : undefined}
                                    rel="noopener noreferrer"
                                    className="block bg-charcoal-light/60 backdrop-blur-sm border border-platinum/10 rounded-2xl p-4 hover:border-platinum/20 transition-all group"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-platinum/10 flex items-center justify-center text-platinum-dark group-hover:text-platinum transition-colors">
                                            {item.icon}
                                        </div>
                                        <div>
                                            <span className="text-platinum-dark text-xs uppercase tracking-wider font-light">{item.type}</span>
                                            <p className="text-platinum text-sm font-light">{item.value}</p>
                                        </div>
                                    </div>
                                </a>
                            </FadeUp>
                        ))}
                    </FadeUp>

                    {/* Contact Form */}
                    <FadeUp delay={0.2} className="lg:col-span-3">
                        <form onSubmit={handleSubmit} className="bg-charcoal-light/60 backdrop-blur-sm border border-platinum/10 rounded-2xl p-6 sm:p-8">
                            <div className="space-y-4">
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="name" className="block text-sm text-platinum-dark mb-2 font-light">
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full px-4 py-3 bg-charcoal/60 border border-platinum/10 rounded-xl text-platinum placeholder:text-platinum-dim focus:outline-none focus:border-platinum/25 transition-colors text-sm font-light"
                                            placeholder="Your name"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-sm text-platinum-dark mb-2 font-light">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full px-4 py-3 bg-charcoal/60 border border-platinum/10 rounded-xl text-platinum placeholder:text-platinum-dim focus:outline-none focus:border-platinum/25 transition-colors text-sm font-light"
                                            placeholder="your@email.com"
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm text-platinum-dark mb-2 font-light">
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        rows={5}
                                        className="w-full px-4 py-3 bg-charcoal/60 border border-platinum/10 rounded-xl text-platinum placeholder:text-platinum-dim focus:outline-none focus:border-platinum/25 transition-colors resize-none text-sm font-light"
                                        placeholder="Tell me about your project or opportunity..."
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={formState !== 'idle'}
                                    className="btn-primary w-full flex items-center justify-center gap-2"
                                >
                                    {formState === 'idle' && (
                                        <>
                                            Send Message
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                            </svg>
                                        </>
                                    )}
                                    {formState === 'sending' && (
                                        <>
                                            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                            </svg>
                                            Sending...
                                        </>
                                    )}
                                    {formState === 'sent' && (
                                        <>
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                            Message Sent!
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </FadeUp>
                </div>
            </ScrollFadeSection>
        </section>
    )
}
