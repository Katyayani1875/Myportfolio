'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { ScrollFadeSection, FadeUp, ScrollFadeCard } from '../effects/ScrollAnimations'

const projects = [
    {
        id: 1,
        title: 'DevSync',
        tagline: 'Real-Time Collaborative IDE',
        description: 'A full-stack collaborative platform where developers can solve complex real-time synchronization challenges while working in shared coding rooms.',
        tech: ['Next.js', 'NestJS', 'TypeScript', 'MongoDB', 'Socket.IO', 'Y.js', 'Docker', 'AWS Lambda', 'WebRTC'],
        highlights: [
            'Real-time collaborative editing',
            'Conflict-free replicated data types with Y.js',
            'Shared coding rooms and low-latency sync',
        ],
        github: 'https://github.com/katyayanim12',
    },
    {
        id: 2,
        title: 'AINewsBuzz',
        tagline: 'AI News Intelligence Platform',
        description: 'An AI-powered news intelligence platform that processes articles for summarization, sentiment analysis, and fake news detection.',
        tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Gemini API', 'Socket.IO', 'JWT', 'Google OAuth'],
        highlights: [
            'Large-scale text summarization with Gemini API',
            'Sentiment and fake news detection',
            'Increased user engagement by 40%',
        ],
        github: 'https://github.com/katyayanim12',
        live: 'https://ai-news-buzz.vercel.app',
    },
]

export default function Projects() {
    const [hoveredId, setHoveredId] = useState<number | null>(null)

    return (
        <section id="projects" className="relative py-16 sm:py-24 overflow-hidden">
            <ScrollFadeSection className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* Header */}
                <FadeUp className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
                    <span className="section-label">Projects</span>
                    <h2 className="section-title">
                        Things I've <span className="text-gradient">Built</span>
                    </h2>
                    <p className="section-subtitle mx-auto mt-4 font-light">
                        Selected projects that demonstrate my approach to problem-solving.
                    </p>
                </FadeUp>

                {/* Project Cards - Each card fades out as you scroll past */}
                <div className="space-y-6 sm:space-y-8 max-w-4xl mx-auto">
                    {projects.map((project, index) => (
                        <ScrollFadeCard key={project.id}>
                            <div
                                onMouseEnter={() => setHoveredId(project.id)}
                                onMouseLeave={() => setHoveredId(null)}
                                className="group"
                            >
                                <div className="bg-charcoal-light/60 backdrop-blur-sm border border-platinum/10 rounded-2xl overflow-hidden hover:border-platinum/20 transition-all">
                                    <div className="grid md:grid-cols-5">
                                        {/* Visual */}
                                        <div className={`relative h-40 sm:h-48 md:h-auto md:col-span-2 ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                                            <div className="absolute inset-0 bg-gradient-to-br from-platinum/5 to-platinum/10" />
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <motion.div
                                                    animate={{ scale: hoveredId === project.id ? 1.1 : 1 }}
                                                    transition={{ duration: 0.4 }}
                                                    className="text-5xl sm:text-6xl md:text-7xl font-display font-bold text-platinum/5"
                                                >
                                                    {project.title.slice(0, 2)}
                                                </motion.div>
                                            </div>

                                            {/* Project links on hover */}
                                            <motion.div
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: hoveredId === project.id ? 1 : 0 }}
                                                className="absolute inset-0 flex items-center justify-center gap-3 bg-charcoal-deep/60"
                                            >
                                                <a
                                                    href={project.github}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-platinum/10 backdrop-blur flex items-center justify-center text-platinum hover:bg-platinum hover:text-charcoal-deep transition-all"
                                                >
                                                    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                                                        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                                                    </svg>
                                                </a>
                                                {project.live && (
                                                    <a
                                                        href={project.live}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        aria-label={`Open ${project.title} live site`}
                                                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-platinum/10 backdrop-blur flex items-center justify-center text-platinum hover:bg-platinum hover:text-charcoal-deep transition-all"
                                                    >
                                                        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.5 6H18m0 0v4.5M18 6l-7.5 7.5M6 8.25v9.75h9.75" />
                                                        </svg>
                                                    </a>
                                                )}
                                            </motion.div>
                                        </div>

                                        {/* Content */}
                                        <div className={`p-5 sm:p-6 md:col-span-3 ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                                            <span className="text-sm font-medium text-platinum-dark">
                                                {project.tagline}
                                            </span>

                                            <h3 className="font-display text-xl sm:text-2xl font-bold text-platinum mt-1 mb-3">
                                                {project.title}
                                            </h3>

                                            <p className="text-platinum-dim text-sm leading-relaxed mb-4 font-light">
                                                {project.description}
                                            </p>

                                            <ul className="space-y-1.5 mb-4">
                                                {project.highlights.map((highlight, i) => (
                                                    <li key={i} className="flex items-center gap-2 text-sm text-platinum-muted font-light">
                                                        <span className="w-1 h-1 rounded-full bg-platinum-dark" />
                                                        {highlight}
                                                    </li>
                                                ))}
                                            </ul>

                                            <div className="flex flex-wrap gap-2">
                                                {project.tech.map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className="px-2.5 py-1 text-xs text-platinum-dark bg-platinum/5 rounded-lg border border-platinum/8 font-light"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>

                                            {project.live && (
                                                <a
                                                    href={project.live}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-2 mt-4 text-sm text-platinum hover:text-platinum-bright transition-colors"
                                                >
                                                    Live Project
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.5 6H18m0 0v4.5M18 6l-7.5 7.5M6 8.25v9.75h9.75" />
                                                    </svg>
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </ScrollFadeCard>
                    ))}
                </div>

                {/* GitHub CTA */}
                <FadeUp delay={0.3} className="mt-10 sm:mt-12 text-center">
                    <a
                        href="https://github.com/Katyayani1875"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary inline-flex items-center gap-2"
                    >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                        </svg>
                        More on GitHub
                    </a>
                </FadeUp>
            </ScrollFadeSection>
        </section>
    )
}
