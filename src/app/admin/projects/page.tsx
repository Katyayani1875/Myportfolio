'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

interface Project {
    _id: string
    title: string
    subtitle: string
    description: string
    tech: string[]
    github?: string
    live?: string
    featured: boolean
    order: number
}

export default function AdminProjects() {
    const { data: session, status } = useSession()
    const router = useRouter()
    const [projects, setProjects] = useState<Project[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [showForm, setShowForm] = useState(false)
    const [editingProject, setEditingProject] = useState<Project | null>(null)
    const [formData, setFormData] = useState({
        title: '',
        subtitle: '',
        description: '',
        tech: '',
        github: '',
        live: '',
        featured: false,
        order: 0,
    })

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/admin/login')
        }
    }, [status, router])

    useEffect(() => {
        fetchProjects()
    }, [])

    const fetchProjects = async () => {
        try {
            const res = await fetch('/api/projects')
            const data = await res.json()
            setProjects(data.projects || [])
        } catch (error) {
            console.error('Error fetching projects:', error)
        } finally {
            setIsLoading(false)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        const projectData = {
            ...formData,
            tech: formData.tech.split(',').map(t => t.trim()).filter(Boolean),
        }

        try {
            if (editingProject) {
                await fetch(`/api/projects/${editingProject._id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(projectData),
                })
            } else {
                await fetch('/api/projects', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(projectData),
                })
            }

            setShowForm(false)
            setEditingProject(null)
            resetForm()
            fetchProjects()
        } catch (error) {
            console.error('Error saving project:', error)
        }
    }

    const handleEdit = (project: Project) => {
        setEditingProject(project)
        setFormData({
            title: project.title,
            subtitle: project.subtitle,
            description: project.description,
            tech: project.tech.join(', '),
            github: project.github || '',
            live: project.live || '',
            featured: project.featured,
            order: project.order,
        })
        setShowForm(true)
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this project?')) return

        try {
            await fetch(`/api/projects/${id}`, { method: 'DELETE' })
            fetchProjects()
        } catch (error) {
            console.error('Error deleting project:', error)
        }
    }

    const resetForm = () => {
        setFormData({
            title: '',
            subtitle: '',
            description: '',
            tech: '',
            github: '',
            live: '',
            featured: false,
            order: 0,
        })
    }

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
                        <span className="text-champagne font-medium">Projects Management</span>
                    </div>
                    <button
                        onClick={() => { setShowForm(true); setEditingProject(null); resetForm(); }}
                        className="btn-primary text-sm py-2 px-4"
                    >
                        + Add Project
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
                            className="glass-card p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
                        >
                            <h2 className="font-display text-2xl font-bold text-champagne mb-6">
                                {editingProject ? 'Edit Project' : 'Add New Project'}
                            </h2>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm text-champagne-muted mb-2">Title</label>
                                        <input
                                            type="text"
                                            value={formData.title}
                                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                            required
                                            className="w-full px-4 py-3 bg-charcoal-light/50 border border-charcoal-muted/50 rounded-lg text-champagne focus:border-gold/50"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm text-champagne-muted mb-2">Subtitle</label>
                                        <input
                                            type="text"
                                            value={formData.subtitle}
                                            onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                                            required
                                            className="w-full px-4 py-3 bg-charcoal-light/50 border border-charcoal-muted/50 rounded-lg text-champagne focus:border-gold/50"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm text-champagne-muted mb-2">Description</label>
                                    <textarea
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        required
                                        rows={4}
                                        className="w-full px-4 py-3 bg-charcoal-light/50 border border-charcoal-muted/50 rounded-lg text-champagne focus:border-gold/50 resize-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm text-champagne-muted mb-2">Tech Stack (comma-separated)</label>
                                    <input
                                        type="text"
                                        value={formData.tech}
                                        onChange={(e) => setFormData({ ...formData, tech: e.target.value })}
                                        placeholder="React, Node.js, MongoDB"
                                        className="w-full px-4 py-3 bg-charcoal-light/50 border border-charcoal-muted/50 rounded-lg text-champagne focus:border-gold/50"
                                    />
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm text-champagne-muted mb-2">GitHub URL</label>
                                        <input
                                            type="url"
                                            value={formData.github}
                                            onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                                            className="w-full px-4 py-3 bg-charcoal-light/50 border border-charcoal-muted/50 rounded-lg text-champagne focus:border-gold/50"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm text-champagne-muted mb-2">Live URL</label>
                                        <input
                                            type="url"
                                            value={formData.live}
                                            onChange={(e) => setFormData({ ...formData, live: e.target.value })}
                                            className="w-full px-4 py-3 bg-charcoal-light/50 border border-charcoal-muted/50 rounded-lg text-champagne focus:border-gold/50"
                                        />
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={formData.featured}
                                            onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                                            className="w-4 h-4 rounded border-charcoal-muted bg-charcoal-light text-gold focus:ring-gold"
                                        />
                                        <span className="text-champagne-muted">Featured Project</span>
                                    </label>

                                    <div className="flex items-center gap-2">
                                        <label className="text-champagne-muted">Order:</label>
                                        <input
                                            type="number"
                                            value={formData.order}
                                            onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })}
                                            className="w-20 px-3 py-2 bg-charcoal-light/50 border border-charcoal-muted/50 rounded-lg text-champagne focus:border-gold/50"
                                        />
                                    </div>
                                </div>

                                <div className="flex gap-4 pt-4">
                                    <button type="submit" className="btn-primary">
                                        {editingProject ? 'Update Project' : 'Create Project'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => { setShowForm(false); setEditingProject(null); }}
                                        className="btn-secondary"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>
                )}

                {/* Projects List */}
                <div className="space-y-4">
                    {projects.length === 0 ? (
                        <div className="glass-card p-12 text-center">
                            <p className="text-champagne-muted">No projects yet. Add your first project!</p>
                        </div>
                    ) : (
                        projects.map((project, index) => (
                            <motion.div
                                key={project._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="glass-card p-6 flex items-start justify-between gap-4"
                            >
                                <div className="flex-grow">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="font-display text-lg font-semibold text-champagne">
                                            {project.title}
                                        </h3>
                                        {project.featured && (
                                            <span className="px-2 py-0.5 text-xs text-gold border border-gold/30 rounded bg-gold/10">
                                                Featured
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-champagne-muted text-sm mb-2">{project.subtitle}</p>
                                    <p className="text-champagne-muted/60 text-sm line-clamp-2">{project.description}</p>
                                    <div className="flex flex-wrap gap-1 mt-3">
                                        {project.tech.slice(0, 5).map((tech) => (
                                            <span key={tech} className="px-2 py-0.5 text-xs text-champagne-muted bg-charcoal-light/50 rounded">
                                                {tech}
                                            </span>
                                        ))}
                                        {project.tech.length > 5 && (
                                            <span className="px-2 py-0.5 text-xs text-gold">+{project.tech.length - 5} more</span>
                                        )}
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handleEdit(project)}
                                        className="p-2 text-champagne-muted hover:text-gold transition-colors"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                        </svg>
                                    </button>
                                    <button
                                        onClick={() => handleDelete(project._id)}
                                        className="p-2 text-champagne-muted hover:text-red-400 transition-colors"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                </div>
                            </motion.div>
                        ))
                    )}
                </div>
            </main>
        </div>
    )
}
