import { ObjectId } from 'mongodb'

export interface Profile {
    _id?: ObjectId
    name: string
    title: string
    summary: string
    email: string
    phone: string
    location: string
    linkedin: string
    github: string
    resumeUrl?: string
    imageUrl?: string
    updatedAt: Date
}

export interface UpdateProfileInput {
    name?: string
    title?: string
    summary?: string
    email?: string
    phone?: string
    location?: string
    linkedin?: string
    github?: string
    resumeUrl?: string
    imageUrl?: string
}

export const DEFAULT_PROFILE: Omit<Profile, '_id'> = {
    name: 'Katyayani Mishra',
    title: 'Software Engineer - Full Stack GenAI',
    summary: 'Results-driven Software Engineer specializing in the architecture, design, and deployment of secure, scalable web applications with a focus on Generative AI and the MERN stack. Experienced in LLM-powered features, cross-functional delivery, and cloud-native solutions on AWS.',
    email: 'mishrakatyayani03@gmail.com',
    phone: '+91 8127435173',
    location: 'Lucknow, India',
    linkedin: 'https://linkedin.com/in/katyayanim12',
    github: 'https://github.com/katyayanim12',
    resumeUrl: '/assets/resume/Katyayani_Mishra_resume_.pdf',
    imageUrl: '/assets/images/profile.jpg',
    updatedAt: new Date(),
}
