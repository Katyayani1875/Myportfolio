'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'

export default function AdminLogin() {
    const router = useRouter()
    const [formData, setFormData] = useState({ username: '', password: '' })
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        setError('')

        try {
            const result = await signIn('credentials', {
                username: formData.username,
                password: formData.password,
                redirect: false,
            })

            if (result?.error) {
                setError('Invalid credentials')
            } else {
                router.push('/admin')
                router.refresh()
            }
        } catch (err) {
            setError('An error occurred')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-charcoal-deep flex items-center justify-center px-6">
            {/* Background effects */}
            <div
                className="fixed inset-0 pointer-events-none"
                style={{
                    background: `
            radial-gradient(ellipse 60% 40% at 50% 0%, rgba(212, 175, 55, 0.05), transparent),
            radial-gradient(ellipse 60% 40% at 50% 100%, rgba(245, 240, 230, 0.02), transparent)
          `,
                }}
            />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="w-full max-w-md"
            >
                {/* Logo */}
                <div className="text-center mb-8">
                    <h1 className="font-display text-3xl font-bold">
                        <span className="text-champagne">K</span>
                        <span className="text-gold">.</span>
                        <span className="text-champagne-muted"> Admin</span>
                    </h1>
                    <p className="text-champagne-muted/60 mt-2">Sign in to manage your portfolio</p>
                </div>

                {/* Login Form */}
                <div className="glass-card p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm text-center">
                                {error}
                            </div>
                        )}

                        <div>
                            <label htmlFor="username" className="block text-sm text-champagne-muted mb-2">
                                Username
                            </label>
                            <input
                                type="text"
                                id="username"
                                value={formData.username}
                                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                required
                                className="w-full px-4 py-3 bg-charcoal-light/50 border border-charcoal-muted/50 rounded-lg text-champagne placeholder-champagne-muted/40 focus:border-gold/50 focus:ring-1 focus:ring-gold/50 transition-all duration-300"
                                placeholder="Enter username"
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm text-champagne-muted mb-2">
                                Password
                            </label>
                            <input
                                type="password"
                                id="password"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                required
                                className="w-full px-4 py-3 bg-charcoal-light/50 border border-charcoal-muted/50 rounded-lg text-champagne placeholder-champagne-muted/40 focus:border-gold/50 focus:ring-1 focus:ring-gold/50 transition-all duration-300"
                                placeholder="Enter password"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                    </svg>
                                    Signing in...
                                </span>
                            ) : (
                                'Sign In'
                            )}
                        </button>
                    </form>
                </div>

                {/* Back to portfolio */}
                <div className="text-center mt-6">
                    <a href="/" className="text-champagne-muted hover:text-gold transition-colors duration-300 text-sm">
                        ← Back to Portfolio
                    </a>
                </div>
            </motion.div>
        </div>
    )
}
