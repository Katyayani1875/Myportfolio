'use client'

import { ScrollFadeSection, FadeUp, StaggerContainer, StaggerItem } from '../effects/ScrollAnimations'

const education = [
    {
        degree: 'Bachelor of Technology in Computer Science',
        school: 'Dr. A.P.J. Abdul Kalam Technical University',
        location: 'Lucknow',
        period: 'Expected 2026',
        status: 'In Progress',
    },
    {
        degree: 'High School and Intermediate',
        school: 'Rani Laxmi Bai Memorial School',
        location: 'Lucknow',
        period: '2018 - 2022',
        status: 'Completed',
    },
]

const certifications = [
    {
        title: 'Co-Organizer, Google Developer Group on Campus',
        issuer: '2023 - 2025',
    },
    {
        title: 'Introduction to Generative AI',
        issuer: 'Google Cloud - May 2024',
    },
]

export default function Education() {
    return (
        <section id="education" className="relative py-16 sm:py-24 overflow-hidden">
            <ScrollFadeSection className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* Section Header */}
                <FadeUp className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
                    <span className="section-label">Background</span>
                    <h2 className="section-title">
                        Education & <span className="text-gradient">Credentials</span>
                    </h2>
                </FadeUp>

                {/* Content Grid */}
                <div className="grid md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
                    {/* Academic */}
                    <FadeUp className="space-y-4">
                        <h3 className="text-sm font-medium text-platinum-dim uppercase tracking-wider mb-4 sm:mb-6 flex items-center gap-3">
                            <svg className="w-4 h-4 text-platinum-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                            </svg>
                            Academic
                        </h3>

                        <StaggerContainer className="space-y-4">
                            {education.map((edu) => (
                                <StaggerItem key={edu.degree}>
                                    <div className="bg-charcoal-light/60 backdrop-blur-sm border border-platinum/10 rounded-2xl p-5 sm:p-6 hover:border-platinum/20 transition-all">
                                        <div className="flex items-start justify-between gap-3">
                                            <div>
                                                <h4 className="font-display text-base sm:text-lg font-semibold text-platinum mb-1">
                                                    {edu.degree}
                                                </h4>
                                                <p className="text-platinum-dark text-sm font-light">
                                                    {edu.school} - {edu.location}
                                                </p>
                                                <p className="text-platinum-dim text-xs mt-2 font-light">{edu.period}</p>
                                            </div>
                                            <span className="text-xs text-platinum-dim px-2 py-1 rounded-lg bg-platinum/5 border border-platinum/10">
                                                {edu.status}
                                            </span>
                                        </div>
                                    </div>
                                </StaggerItem>
                            ))}
                        </StaggerContainer>
                    </FadeUp>

                    {/* Certifications */}
                    <FadeUp delay={0.1} className="space-y-4">
                        <h3 className="text-sm font-medium text-platinum-dim uppercase tracking-wider mb-4 sm:mb-6 flex items-center gap-3">
                            <svg className="w-4 h-4 text-platinum-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                            </svg>
                            Certifications & Community
                        </h3>

                        <StaggerContainer className="space-y-4">
                            {certifications.map((cert) => (
                                <StaggerItem key={cert.title}>
                                    <div className="bg-charcoal-light/60 backdrop-blur-sm border border-platinum/10 rounded-2xl p-5 sm:p-6 hover:border-platinum/20 transition-all">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3 sm:gap-4">
                                                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-platinum/10 flex items-center justify-center flex-shrink-0">
                                                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-platinum-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                                                    </svg>
                                                </div>
                                                <div>
                                                    <h4 className="font-medium text-platinum text-sm sm:text-base">{cert.title}</h4>
                                                    <p className="text-platinum-dark text-xs sm:text-sm font-light">{cert.issuer}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-1 text-green-400 text-xs">
                                                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                </StaggerItem>
                            ))}

                            {/* Learning */}
                            <StaggerItem>
                                <div className="bg-charcoal-light/40 border border-platinum/8 border-dashed rounded-2xl p-5 sm:p-6">
                                    <div className="flex items-center gap-3 sm:gap-4">
                                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-platinum/5 border border-platinum/15 flex items-center justify-center flex-shrink-0">
                                            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-platinum-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h4 className="font-medium text-platinum-muted text-sm sm:text-base">Continuous Learning</h4>
                                            <p className="text-platinum-dim text-xs sm:text-sm font-light">Always exploring new technologies</p>
                                        </div>
                                    </div>
                                </div>
                            </StaggerItem>
                        </StaggerContainer>
                    </FadeUp>
                </div>
            </ScrollFadeSection>
        </section>
    )
}
