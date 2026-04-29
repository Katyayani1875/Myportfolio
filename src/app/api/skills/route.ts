import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { getDatabase } from '@/lib/mongodb'
import { CreateSkillInput, Skill } from '@/lib/models/Skill'
import { ObjectId } from 'mongodb'

export async function GET() {
    try {
        const db = await getDatabase()
        const skills = await db
            .collection<Skill>('skills')
            .find({})
            .sort({ category: 1, order: 1 })
            .toArray()

        return NextResponse.json({ skills })
    } catch (error) {
        console.error('Error fetching skills:', error)
        return NextResponse.json({ error: 'Failed to fetch skills' }, { status: 500 })
    }
}

export async function POST(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions)
        if (!session) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const body: CreateSkillInput = await request.json()

        const db = await getDatabase()
        const now = new Date()

        const skill: Omit<Skill, '_id'> = {
            ...body,
            order: body.order ?? 0,
            createdAt: now,
            updatedAt: now,
        }

        const result = await db.collection('skills').insertOne(skill)

        return NextResponse.json({
            success: true,
            skillId: result.insertedId
        }, { status: 201 })
    } catch (error) {
        console.error('Error creating skill:', error)
        return NextResponse.json({ error: 'Failed to create skill' }, { status: 500 })
    }
}

export async function DELETE(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions)
        if (!session) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const { searchParams } = new URL(request.url)
        const id = searchParams.get('id')

        if (!id) {
            return NextResponse.json({ error: 'ID is required' }, { status: 400 })
        }

        const db = await getDatabase()
        const result = await db.collection('skills').deleteOne({
            _id: new ObjectId(id)
        })

        if (result.deletedCount === 0) {
            return NextResponse.json({ error: 'Skill not found' }, { status: 404 })
        }

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error('Error deleting skill:', error)
        return NextResponse.json({ error: 'Failed to delete skill' }, { status: 500 })
    }
}
