'use client'

import { ScrollFadeSection, FadeUp, ScrollFadeCard } from '../effects/ScrollAnimations'

const experiences = [
    {
        role: 'Software Engineer Intern',
        company: 'Arcstream Technologies',
        location: 'On-Site, Hyderabad',
        period: 'Jan 2026 - April 2026',
        description: 'Built and improved enterprise SaaS workflows across frontend, AI voice assessment, cloud certification, and backend microservices.',
        highlights: [
            'Shipped production-grade features for SalesBoost v2, supporting 10,000+ learners with React and TypeScript',
            'Implemented role-based assignment propagation across 3+ hierarchy levels, cutting manual admin effort by 40%',
            'Integrated AudEERing devAIce Web API through Supabase Edge Functions for real-time emotional dimension and ASR analysis',
            'Improved SCORM workflows with certificate generation, S3 hosting, and UX improvements to raise learner experience',
            'Resolved critical async job failures in BRAVO microservices and optimized 5+ RCA runbooks to speed incident triage by 30%',
        ],
        tech: ['React', 'TypeScript', 'Node.js', 'Supabase', 'AWS S3', 'PostgreSQL'],
    },
    {
        role: 'Software Developer Intern',
        company: 'NXTHub Consulting',
        location: 'Remote',
        period: 'Aug 2024 - Oct 2024',
        description: 'Architected backend services and deployment workflows for scalable user-facing systems.',
        highlights: [
            'Architected and scaled Node.js RESTful API services to support 10,000+ monthly active users',
            'Containerized the application with Docker and Jenkins',
            'Improved deployment cycles by 30% through CI/CD pipeline orchestration',
        ],
        tech: ['Node.js', 'REST APIs', 'Docker', 'Jenkins', 'CI/CD'],
    },
]

export default function Experience() {
    return (
        <section id="experience" className="relative py-16 sm:py-24 overflow-hidden">
            <ScrollFadeSection className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* Header */}
                <FadeUp className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
                    <span className="section-label">Experience</span>
                    <h2 className="section-title">
                        Where I've <span className="text-gradient">Worked</span>
                    </h2>
                    <p className="section-subtitle mx-auto mt-4 font-light">
                        Internships that shaped my approach to software development.
                    </p>
                </FadeUp>

                {/* Timeline */}
                <div className="relative max-w-3xl mx-auto">
                    {/* Vertical line */}
                    <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-platinum/30 via-platinum/10 to-transparent" />

                    <div className="space-y-6 sm:space-y-8">
                        {experiences.map((exp) => (
                            <ScrollFadeCard key={`${exp.company}-${exp.role}`} className="relative pl-10 sm:pl-16">
                                {/* Timeline dot */}
                                <div className="absolute left-2.5 sm:left-4 top-6">
                                    <div className="w-3 h-3 rounded-full bg-charcoal-deep border-2 border-platinum-dark" />
                                </div>

                                {/* Card */}
                                <div className="bg-charcoal-light/60 backdrop-blur-sm border border-platinum/10 rounded-2xl p-5 sm:p-6 hover:border-platinum/20 transition-all">
                                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4 mb-3">
                                        <div>
                                            <h3 className="font-display text-lg font-semibold text-platinum">
                                                {exp.role}
                                            </h3>
                                            <p className="text-platinum-dark text-sm font-light">
                                                {exp.company} - {exp.location}
                                            </p>
                                        </div>
                                        <span className="text-xs font-medium text-platinum-dim px-3 py-1.5 rounded-lg bg-platinum/5 border border-platinum/10 self-start">
                                            {exp.period}
                                        </span>
                                    </div>

                                    <p className="text-platinum-dim text-sm leading-relaxed mb-4 font-light">
                                        {exp.description}
                                    </p>

                                    <ul className="space-y-1.5 mb-4">
                                        {exp.highlights.map((highlight, i) => (
                                            <li key={i} className="flex items-start gap-2 text-sm text-platinum-muted font-light">
                                                <span className="w-1 h-1 rounded-full bg-platinum-dark mt-2 flex-shrink-0" />
                                                {highlight}
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="flex flex-wrap gap-2">
                                        {exp.tech.map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-2.5 py-1 text-xs text-platinum-dark bg-platinum/5 rounded-lg border border-platinum/8 font-light"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </ScrollFadeCard>
                        ))}
                    </div>
                </div>
            </ScrollFadeSection>
        </section>
    )
}
