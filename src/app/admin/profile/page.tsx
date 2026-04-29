'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

interface Profile {
    name: string
    title: string
    summary: string
    email: string
    phone: string
    location: string
    linkedin: string
    github: string
    resumeUrl: string
    imageUrl: string
}

export default function AdminProfile() {
    const { data: session, status } = useSession()
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(true)
    const [isSaving, setIsSaving] = useState(false)
    const [saved, setSaved] = useState(false)
    const [formData, setFormData] = useState<Profile>({
        name: '',
        title: '',
        summary: '',
        email: '',
        phone: '',
        location: '',
        linkedin: '',
        github: '',
        resumeUrl: '',
        imageUrl: '',
    })

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/admin/login')
        }
    }, [status, router])

    useEffect(() => {
        fetchProfile()
    }, [])

    const fetchProfile = async () => {
        try {
            const res = await fetch('/api/profile')
            const data = await res.json()
            if (data.profile) {
                setFormData(data.profile)
            }
        } catch (error) {
            console.error('Error fetching profile:', error)
        } finally {
            setIsLoading(false)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSaving(true)

        try {
            await fetch('/api/profile', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            })

            setSaved(true)
            setTimeout(() => setSaved(false), 2000)
        } catch (error) {
            console.error('Error updating profile:', error)
        } finally {
            setIsSaving(false)
        }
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
                        <span className="text-champagne font-medium">Profile Management</span>
                    </div>
                </div>
            </header>

            <main className="max-w-4xl mx-auto px-6 py-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card p-8"
                >
                    <h2 className="font-display text-2xl font-bold text-champagne mb-8">
                        Edit Profile Information
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Basic Info */}
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm text-champagne-muted mb-2">Full Name</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full px-4 py-3 bg-charcoal-light/50 border border-charcoal-muted/50 rounded-lg text-champagne focus:border-gold/50"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-champagne-muted mb-2">Title / Role</label>
                                <input
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    className="w-full px-4 py-3 bg-charcoal-light/50 border border-charcoal-muted/50 rounded-lg text-champagne focus:border-gold/50"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm text-champagne-muted mb-2">Professional Summary</label>
                            <textarea
                                value={formData.summary}
                                onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                                rows={4}
                                className="w-full px-4 py-3 bg-charcoal-light/50 border border-charcoal-muted/50 rounded-lg text-champagne focus:border-gold/50 resize-none"
                            />
                        </div>

                        {/* Contact Info */}
                        <div className="pt-4 border-t border-charcoal-light/30">
                            <h3 className="font-display text-lg font-semibold text-champagne mb-4">Contact Information</h3>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm text-champagne-muted mb-2">Email</label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full px-4 py-3 bg-charcoal-light/50 border border-charcoal-muted/50 rounded-lg text-champagne focus:border-gold/50"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-champagne-muted mb-2">Phone</label>
                                    <input
                                        type="text"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className="w-full px-4 py-3 bg-charcoal-light/50 border border-charcoal-muted/50 rounded-lg text-champagne focus:border-gold/50"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-champagne-muted mb-2">Location</label>
                                    <input
                                        type="text"
                                        value={formData.location}
                                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                        className="w-full px-4 py-3 bg-charcoal-light/50 border border-charcoal-muted/50 rounded-lg text-champagne focus:border-gold/50"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="pt-4 border-t border-charcoal-light/30">
                            <h3 className="font-display text-lg font-semibold text-champagne mb-4">Social Links</h3>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm text-champagne-muted mb-2">LinkedIn URL</label>
                                    <input
                                        type="url"
                                        value={formData.linkedin}
                                        onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                                        className="w-full px-4 py-3 bg-charcoal-light/50 border border-charcoal-muted/50 rounded-lg text-champagne focus:border-gold/50"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-champagne-muted mb-2">GitHub URL</label>
                                    <input
                                        type="url"
                                        value={formData.github}
                                        onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                                        className="w-full px-4 py-3 bg-charcoal-light/50 border border-charcoal-muted/50 rounded-lg text-champagne focus:border-gold/50"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Assets */}
                        <div className="pt-4 border-t border-charcoal-light/30">
                            <h3 className="font-display text-lg font-semibold text-champagne mb-4">Assets</h3>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm text-champagne-muted mb-2">Resume URL (path)</label>
                                    <input
                                        type="text"
                                        value={formData.resumeUrl}
                                        onChange={(e) => setFormData({ ...formData, resumeUrl: e.target.value })}
                                        placeholder="/assets/resume/Katyayani_Mishra_resume_.pdf"
                                        className="w-full px-4 py-3 bg-charcoal-light/50 border border-charcoal-muted/50 rounded-lg text-champagne focus:border-gold/50"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-champagne-muted mb-2">Profile Image URL (path)</label>
                                    <input
                                        type="text"
                                        value={formData.imageUrl}
                                        onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                                        placeholder="/assets/images/profile.jpg"
                                        className="w-full px-4 py-3 bg-charcoal-light/50 border border-charcoal-muted/50 rounded-lg text-champagne focus:border-gold/50"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Submit */}
                        <div className="pt-6">
                            <button
                                type="submit"
                                disabled={isSaving}
                                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSaving ? (
                                    <span className="flex items-center gap-2">
                                        <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                        Saving...
                                    </span>
                                ) : saved ? (
                                    <span className="flex items-center gap-2">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        Saved!
                                    </span>
                                ) : (
                                    'Save Changes'
                                )}
                            </button>
                        </div>
                    </form>
                </motion.div>
            </main>
        </div>
    )
}
