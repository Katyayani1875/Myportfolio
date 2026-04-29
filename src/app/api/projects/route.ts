import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { getDatabase } from '@/lib/mongodb'
import { CreateProjectInput, Project } from '@/lib/models/Project'

export async function GET() {
    try {
        const db = await getDatabase()
        const projects = await db
            .collection<Project>('projects')
            .find({})
            .sort({ order: 1, createdAt: -1 })
            .toArray()

        return NextResponse.json({ projects })
    } catch (error) {
        console.error('Error fetching projects:', error)
        return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 })
    }
}

export async function POST(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions)
        if (!session) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const body: CreateProjectInput = await request.json()

        const db = await getDatabase()
        const now = new Date()

        const project: Omit<Project, '_id'> = {
            ...body,
            featured: body.featured ?? false,
            order: body.order ?? 0,
            createdAt: now,
            updatedAt: now,
        }

        const result = await db.collection('projects').insertOne(project)

        return NextResponse.json({
            success: true,
            projectId: result.insertedId
        }, { status: 201 })
    } catch (error) {
        console.error('Error creating project:', error)
        return NextResponse.json({ error: 'Failed to create project' }, { status: 500 })
    }
}
