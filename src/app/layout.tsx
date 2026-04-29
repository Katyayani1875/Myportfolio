import type { Metadata } from 'next'
import { Playfair_Display, Sora, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    variable: '--font-playfair',
    display: 'swap',
})

const sora = Sora({
    subsets: ['latin'],
    variable: '--font-sora',
    display: 'swap',
})

const jetbrains = JetBrains_Mono({
    subsets: ['latin'],
    weight: ['400', '500', '700'],
    variable: '--font-jetbrains',
    display: 'swap',
})

export const metadata: Metadata = {
    title: 'Katyayani Mishra | Software Engineer',
    description: 'Software Engineer focused on Generative AI, MERN stack applications, cloud-native deployments, and scalable full-stack systems.',
    keywords: ['Software Engineer', 'Full Stack', 'Generative AI', 'MERN', 'React', 'Next.js', 'Node.js', 'AWS', 'Cloud', 'Web Development'],
    authors: [{ name: 'Katyayani Mishra' }],
    openGraph: {
        title: 'Katyayani Mishra | Software Engineer',
        description: 'Software Engineer focused on Generative AI, MERN stack applications, cloud-native deployments, and scalable full-stack systems.',
        type: 'website',
    },
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" className={`${playfair.variable} ${sora.variable} ${jetbrains.variable}`}>
            <body className="min-h-screen bg-charcoal-deep text-platinum antialiased font-sans">
                {children}
            </body>
        </html>
    )
}
