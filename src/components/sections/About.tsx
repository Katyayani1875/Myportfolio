'use client'

import { motion } from 'framer-motion'
import { ScrollFadeSection, FadeUp, StaggerContainer, StaggerItem } from '../effects/ScrollAnimations'

export default function About() {
    return (
        <section id="about" className="relative py-16 sm:py-24 overflow-hidden">
            <ScrollFadeSection className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* Section Header */}
                <FadeUp className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
                    <span className="section-label">About</span>
                    <h2 className="section-title">
                        A Little <span className="text-gradient">About Me</span>
                    </h2>
                </FadeUp>

                {/* Main Content */}
                <div className="grid lg:grid-cols-5 gap-6 sm:gap-8 items-start">
                    {/* Left - Summary */}
                    <FadeUp delay={0.1} className="lg:col-span-3 space-y-6">
                        {/* Main summary */}
                        <div className="bg-charcoal-light/60 backdrop-blur-sm border border-platinum/10 rounded-2xl p-6 sm:p-8">
                            <p className="text-platinum-dark leading-relaxed text-base sm:text-lg mb-4 font-light">
                                I'm a results-driven Software Engineer specializing in the architecture, design, and
                                deployment of secure, scalable web applications with a focus on Generative AI and
                                the MERN stack.
                            </p>
                            <p className="text-platinum-dim leading-relaxed text-base sm:text-lg font-light">
                                I work across full-stack systems, LLM-powered features, cloud-native deployments,
                                and automation workflows, with hands-on experience shipping production-grade
                                intern projects for enterprise users.
                            </p>
                        </div>

                        {/* Interests */}
                        <StaggerContainer className="grid grid-cols-3 gap-3 sm:gap-4">
                            {[
                                { icon: 'code', label: 'Building Products' },
                                { icon: 'cloud', label: 'Cloud & DevOps' },
                                { icon: 'puzzle', label: 'Problem Solving' },
                            ].map((item) => (
                                <StaggerItem key={item.label}>
                                    <div className="bg-charcoal-light/40 border border-platinum/8 rounded-xl p-4 text-center">
                                        <div className="w-8 h-8 mx-auto mb-2 rounded-lg bg-platinum/5 flex items-center justify-center">
                                            {item.icon === 'code' && (
                                                <svg className="w-4 h-4 text-platinum-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                                                </svg>
                                            )}
                                            {item.icon === 'cloud' && (
                                                <svg className="w-4 h-4 text-platinum-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                                                </svg>
                                            )}
                                            {item.icon === 'puzzle' && (
                                                <svg className="w-4 h-4 text-platinum-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
                                                </svg>
                                            )}
                                        </div>
                                        <span className="text-xs sm:text-sm text-platinum-dark font-light">{item.label}</span>
                                    </div>
                                </StaggerItem>
                            ))}
                        </StaggerContainer>

                        {/* Education */}
                        <FadeUp delay={0.3}>
                            <div className="bg-charcoal-light/60 backdrop-blur-sm border border-platinum/10 rounded-2xl p-5 sm:p-6 flex items-center gap-4">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-platinum/10 flex items-center justify-center flex-shrink-0">
                                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-platinum-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                    </svg>
                                </div>
                                <div>
                                    <div className="text-platinum font-medium">Bachelor of Technology in Computer Science</div>
                                    <div className="text-sm text-platinum-dark font-light">Dr. A.P.J. Abdul Kalam Technical University, Lucknow - Expected 2026</div>
                                </div>
                            </div>
                        </FadeUp>
                    </FadeUp>

                    {/* Right - Quick Info */}
                    <FadeUp delay={0.2} className="lg:col-span-2">
                        <div className="bg-charcoal-light/60 backdrop-blur-sm border border-platinum/10 rounded-2xl p-6 sm:p-8">
                            <h3 className="font-display text-lg font-semibold text-platinum mb-6 flex items-center gap-3">
                                <svg className="w-5 h-5 text-platinum-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                                What Drives Me
                            </h3>

                            <StaggerContainer className="space-y-4">
                                {[
                                    {
                                        title: 'Systems Thinking',
                                        desc: 'I enjoy designing reliable workflows across frontend, backend, AI, and cloud layers'
                                    },
                                    {
                                        title: 'Product Impact',
                                        desc: 'I focus on measurable improvements, from faster deployments to stronger user engagement'
                                    },
                                    {
                                        title: 'Growth',
                                        desc: 'Every project is a chance to deepen my engineering judgment and learn new tools'
                                    },
                                ].map((item) => (
                                    <StaggerItem key={item.title}>
                                        <div className="p-4 rounded-xl bg-charcoal/40 border border-platinum/5">
                                            <h4 className="font-medium text-platinum mb-1">
                                                {item.title}
                                            </h4>
                                            <p className="text-sm text-platinum-dim leading-relaxed font-light">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </StaggerItem>
                                ))}
                            </StaggerContainer>

                            {/* Resume download */}
                            <div className="mt-8 pt-6 border-t border-platinum/5">
                                <a
                                    href="/assets/resume/Katyayani_Mishra_resume_.pdf"
                                    download
                                    className="btn-secondary w-full text-center flex items-center justify-center gap-2 text-sm"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                    Download Resume
                                </a>
                            </div>
                        </div>
                    </FadeUp>
                </div>
            </ScrollFadeSection>
        </section>
    )
}
