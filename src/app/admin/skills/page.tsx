'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

const SKILL_CATEGORIES = [
    'Languages',
    'Frontend',
    'Backend',
    'Database',
    'Cloud & DevOps',
    'Tools & Concepts',
]

interface Skill {
    _id: string
    category: string
    name: string
    order: number
}

export default function AdminSkills() {
    const { data: session, status } = useSession()
    const router = useRouter()
    const [skills, setSkills] = useState<Skill[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [showForm, setShowForm] = useState(false)
    const [formData, setFormData] = useState({
        category: SKILL_CATEGORIES[0],
        name: '',
        order: 0,
    })

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/admin/login')
        }
    }, [status, router])

    useEffect(() => {
        fetchSkills()
    }, [])

    const fetchSkills = async () => {
        try {
            const res = await fetch('/api/skills')
            const data = await res.json()
            setSkills(data.skills || [])
        } catch (error) {
            console.error('Error fetching skills:', error)
        } finally {
            setIsLoading(false)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        try {
            await fetch('/api/skills', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            })

            setShowForm(false)
            setFormData({ category: SKILL_CATEGORIES[0], name: '', order: 0 })
            fetchSkills()
        } catch (error) {
            console.error('Error creating skill:', error)
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this skill?')) return

        try {
            await fetch(`/api/skills?id=${id}`, { method: 'DELETE' })
            fetchSkills()
        } catch (error) {
            console.error('Error deleting skill:', error)
        }
    }

    const groupedSkills = SKILL_CATEGORIES.reduce((acc, category) => {
        acc[category] = skills.filter(s => s.category === category)
        return acc
    }, {} as Record<string, Skill[]>)

    if (status === 'loading' || isLoading) {
        return (
            <div className="min-h-screen bg-charcoal-deep flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
            </div>
        )
    }

    if (!session) {
        return null
    }

    return (
        <div className="min-h-screen bg-charcoal-deep">
            {/* Header */}
            <header className="border-b border-charcoal-light/30">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/admin" className="text-champagne-muted hover:text-gold transition-colors">
                            ← Back
                        </Link>
                        <span className="text-champagne-muted/40">|</span>
                        <span className="text-champagne font-medium">Skills Management</span>
                    </div>
                    <button
                        onClick={() => setShowForm(true)}
                        className="btn-primary text-sm py-2 px-4"
                    >
                        + Add Skill
                    </button>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-12">
                {/* Form Modal */}
                {showForm && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="fixed inset-0 bg-charcoal-deep/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
                    >
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="glass-card p-8 w-full max-w-md"
                        >
                            <h2 className="font-display text-2xl font-bold text-champagne mb-6">
                                Add New Skill
                            </h2>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm text-champagne-muted mb-2">Category</label>
                                    <select
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        className="w-full px-4 py-3 bg-charcoal-light/50 border border-charcoal-muted/50 rounded-lg text-champagne focus:border-gold/50"
                                    >
                                        {SKILL_CATEGORIES.map((cat) => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm text-champagne-muted mb-2">Skill Name</label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        required
                                        placeholder="e.g., React, Node.js, AWS"
                                        className="w-full px-4 py-3 bg-charcoal-light/50 border border-charcoal-muted/50 rounded-lg text-champagne focus:border-gold/50"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm text-champagne-muted mb-2">Order (for sorting)</label>
                                    <input
                                        type="number"
                                        value={formData.order}
                                        onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })}
                                        className="w-full px-4 py-3 bg-charcoal-light/50 border border-charcoal-muted/50 rounded-lg text-champagne focus:border-gold/50"
                                    />
                                </div>

                                <div className="flex gap-4 pt-4">
                                    <button type="submit" className="btn-primary">
                                        Add Skill
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setShowForm(false)}
                                        className="btn-secondary"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>
                )}

                {/* Skills by Category */}
                <div className="space-y-8">
                    {SKILL_CATEGORIES.map((category, catIndex) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: catIndex * 0.1 }}
                            className="glass-card p-6"
                        >
                            <h3 className="font-display text-lg font-semibold text-champagne mb-4">
                                {category}
                            </h3>

                            <div className="flex flex-wrap gap-2">
                                {groupedSkills[category]?.length === 0 ? (
                                    <span className="text-champagne-muted/50 text-sm">No skills in this category</span>
                                ) : (
                                    groupedSkills[category]?.map((skill) => (
                                        <div
                                            key={skill._id}
                                            className="group flex items-center gap-2 px-3 py-1.5 bg-charcoal-light/50 rounded-lg border border-charcoal-muted/50 hover:border-gold/30 transition-colors"
                                        >
                                            <span className="text-champagne-muted">{skill.name}</span>
                                            <button
                                                onClick={() => handleDelete(skill._id)}
                                                className="opacity-0 group-hover:opacity-100 text-champagne-muted hover:text-red-400 transition-all"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                </svg>
                                            </button>
                                        </div>
                                    ))
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </main>
        </div>
    )
}
