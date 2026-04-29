import { ObjectId } from 'mongodb'

export interface Skill {
    _id?: ObjectId
    category: string
    name: string
    icon?: string
    order: number
    createdAt: Date
    updatedAt: Date
}

export interface CreateSkillInput {
    category: string
    name: string
    icon?: string
    order?: number
}

export interface UpdateSkillInput {
    category?: string
    name?: string
    icon?: string
    order?: number
}

export const SKILL_CATEGORIES = [
    'Languages',
    'Frontend',
    'Backend',
    'Database',
    'Cloud & DevOps',
    'Tools & Concepts',
] as const

export type SkillCategory = typeof SKILL_CATEGORIES[number]
