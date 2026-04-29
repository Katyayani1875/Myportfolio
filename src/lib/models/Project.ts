import { ObjectId } from 'mongodb'

export interface Project {
    _id?: ObjectId
    title: string
    subtitle: string
    description: string
    tech: string[]
    github?: string
    live?: string
    image?: string
    featured: boolean
    order: number
    createdAt: Date
    updatedAt: Date
}

export interface CreateProjectInput {
    title: string
    subtitle: string
    description: string
    tech: string[]
    github?: string
    live?: string
    image?: string
    featured?: boolean
    order?: number
}

export interface UpdateProjectInput {
    title?: string
    subtitle?: string
    description?: string
    tech?: string[]
    github?: string
    live?: string
    image?: string
    featured?: boolean
    order?: number
}
