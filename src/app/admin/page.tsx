'use client'

import { useSession, signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

const adminLinks = [
    {
        title: 'Projects',
        description: 'Manage your featured projects and case studies',
        href: '/admin/projects',
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
        ),
    },
    {
        title: 'Skills',
        description: 'Update your technical skills and expertise',
        href: '/admin/skills',
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
        ),
    },
    {
        title: 'Profile',
        description: 'Edit your personal information and links',
        href: '/admin/profile',
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
        ),
    },
]

export default function AdminDashboard() {
    const { data: session, status } = useSession()
    const router = useRouter()

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/admin/login')
        }
    }, [status, router])

    if (status === 'loading') {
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
                        <Link href="/" className="font-display text-xl font-bold">
                            <span className="text-champagne">K</span>
                            <span className="text-gold">.</span>
                        </Link>
                        <span className="text-champagne-muted/40">|</span>
                        <span className="text-champagne-muted text-sm">Admin Dashboard</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <a
                            href="/"
                            target="_blank"
                            className="text-sm text-champagne-muted hover:text-gold transition-colors duration-300"
                        >
                            View Portfolio
                        </a>
                        <button
                            onClick={() => signOut({ callbackUrl: '/admin/login' })}
                            className="btn-secondary text-sm py-2 px-4"
                        >
                            Sign Out
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-6 py-12">
                {/* Welcome Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-12"
                >
                    <h1 className="font-display text-3xl font-bold text-champagne mb-2">
                        Welcome back, <span className="text-gold">{session.user?.name}</span>
                    </h1>
                    <p className="text-champagne-muted">
                        Manage your portfolio content from here.
                    </p>
                </motion.div>

                {/* Quick Links Grid */}
                <div className="grid md:grid-cols-3 gap-6">
                    {adminLinks.map((link, index) => (
                        <motion.div
                            key={link.title}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <Link
                                href={link.href}
                                className="block glass-card p-6 group hover:border-gold/30 transition-all duration-500"
                            >
                                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-champagne-muted group-hover:bg-gold/20 group-hover:text-gold transition-all duration-300 mb-4">
                                    {link.icon}
                                </div>
                                <h3 className="font-display text-lg font-semibold text-champagne group-hover:text-gold transition-colors duration-300 mb-2">
                                    {link.title}
                                </h3>
                                <p className="text-champagne-muted text-sm">
                                    {link.description}
                                </p>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* Quick Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mt-12 glass-card p-8"
                >
                    <h2 className="font-display text-xl font-semibold text-champagne mb-6">
                        Quick Actions
                    </h2>
                    <div className="flex flex-wrap gap-4">
                        <Link href="/admin/projects" className="btn-primary text-sm py-2 px-4">
                            + Add New Project
                        </Link>
                        <Link href="/admin/skills" className="btn-secondary text-sm py-2 px-4">
                            + Add New Skill
                        </Link>
                        <Link href="/admin/profile" className="btn-secondary text-sm py-2 px-4">
                            Update Profile
                        </Link>
                    </div>
                </motion.div>
            </main>
        </div>
    )
}
