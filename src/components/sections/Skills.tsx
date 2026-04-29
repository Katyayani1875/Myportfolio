'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { ScrollFadeSection, FadeUp } from '../effects/ScrollAnimations'

const skillCategories = [
    {
        id: 'languages',
        label: 'Languages',
        skills: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL'],
    },
    {
        id: 'genai',
        label: 'GenAI & RAG',
        skills: ['AI Architecture', 'Prompt Engineering', 'LangChain', 'LlamaIndex', 'OpenAI API', 'Gemini API', 'Vector Databases'],
    },
    {
        id: 'frontend',
        label: 'Frontend',
        skills: ['React', 'Next.js', 'Redux', 'Context API', 'HTML5', 'CSS3', 'Tailwind CSS', 'ShadCN UI'],
    },
    {
        id: 'backend',
        label: 'Backend',
        skills: ['Node.js', 'NestJS', 'Express.js', 'Spring Boot', 'Microservices', 'REST APIs', 'JWT'],
    },
    {
        id: 'database',
        label: 'Data',
        skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'Prisma', 'Supabase'],
    },
    {
        id: 'cloud',
        label: 'Cloud & Tools',
        skills: ['AWS S3', 'AWS CDK', 'Docker', 'Git', 'GitHub Actions', 'CI/CD', 'Jenkins', 'OOP', 'DSA'],
    },
]

export default function Skills() {
    const [activeCategory, setActiveCategory] = useState(skillCategories[0].id)

    return (
        <section id="skills" className="relative py-16 sm:py-24 overflow-hidden">
            <ScrollFadeSection className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* Header */}
                <FadeUp className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
                    <span className="section-label">Skills</span>
                    <h2 className="section-title">
                        Technologies I <span className="text-gradient">Work With</span>
                    </h2>
                    <p className="section-subtitle mx-auto mt-4 font-light">
                        The tools and technologies I use to bring ideas to life.
                    </p>
                </FadeUp>

                {/* Skills Grid */}
                <FadeUp delay={0.1} className="grid lg:grid-cols-4 gap-4 sm:gap-6">
                    {/* Category tabs */}
                    <div className="lg:col-span-1">
                        <div className="bg-charcoal-light/60 backdrop-blur-sm border border-platinum/10 rounded-2xl p-2 sm:p-3 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible">
                            {skillCategories.map((category) => (
                                <button
                                    key={category.id}
                                    onClick={() => setActiveCategory(category.id)}
                                    className={`px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl text-left text-sm font-medium whitespace-nowrap transition-all duration-300 ${activeCategory === category.id
                                        ? 'bg-platinum text-charcoal-deep'
                                        : 'text-platinum-dark hover:text-platinum hover:bg-platinum/5'
                                        }`}
                                >
                                    {category.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Skills display */}
                    <div className="lg:col-span-3">
                        <div className="bg-charcoal-light/60 backdrop-blur-sm border border-platinum/10 rounded-2xl p-6 sm:p-8">
                            {skillCategories.map((category) => (
                                category.id === activeCategory && (
                                    <motion.div
                                        key={category.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <h3 className="font-display text-lg sm:text-xl font-semibold text-platinum mb-6">
                                            {category.label}
                                        </h3>

                                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3">
                                            {category.skills.map((skill, index) => (
                                                <motion.div
                                                    key={skill}
                                                    initial={{ opacity: 0, scale: 0.9 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    transition={{ delay: index * 0.05 }}
                                                    className="px-3 sm:px-4 py-2.5 sm:py-3 text-sm text-platinum-muted bg-charcoal/60 border border-platinum/10 rounded-xl text-center hover:border-platinum/20 hover:text-platinum transition-all font-light"
                                                >
                                                    {skill}
                                                </motion.div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )
                            ))}
                        </div>
                    </div>
                </FadeUp>
            </ScrollFadeSection>
        </section>
    )
}
