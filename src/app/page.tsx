import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import InteractiveBackground from '@/components/effects/InteractiveBackground'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Skills from '@/components/sections/Skills'
import Experience from '@/components/sections/Experience'
import Projects from '@/components/sections/Projects'
import Education from '@/components/sections/Education'
import Contact from '@/components/sections/Contact'

export default function Home() {
    return (
        <main className="relative min-h-screen">
            {/* Interactive Background Effects */}
            <InteractiveBackground />

            {/* Navigation */}
            <Navbar />

            {/* Content Layer */}
            <div className="content-layer">
                {/* Hero Section */}
                <Hero />

                {/* About Section */}
                <About />

                {/* Skills Section */}
                <Skills />

                {/* Experience Section */}
                <Experience />

                {/* Projects Section */}
                <Projects />

                {/* Education & Certifications */}
                <Education />

                {/* Contact Section */}
                <Contact />

                {/* Footer */}
                <Footer />
            </div>
        </main>
    )
}
