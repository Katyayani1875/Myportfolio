import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { getDatabase } from '@/lib/mongodb'
import { UpdateProfileInput, Profile, DEFAULT_PROFILE } from '@/lib/models/Profile'

export async function GET() {
    try {
        const db = await getDatabase()
        let profile = await db.collection<Profile>('profile').findOne({})

        // If no profile exists, return the default profile
        if (!profile) {
            return NextResponse.json({ profile: { ...DEFAULT_PROFILE, _id: null } })
        }

        return NextResponse.json({ profile })
    } catch (error) {
        console.error('Error fetching profile:', error)
        return NextResponse.json({ error: 'Failed to fetch profile' }, { status: 500 })
    }
}

export async function PUT(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions)
        if (!session) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const body: UpdateProfileInput = await request.json()
        const db = await getDatabase()

        // Upsert - update if exists, insert if not
        const result = await db.collection('profile').updateOne(
            {},
            {
                $set: {
                    ...body,
                    updatedAt: new Date()
                },
                $setOnInsert: {
                    ...DEFAULT_PROFILE,
                }
            },
            { upsert: true }
        )

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error('Error updating profile:', error)
        return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 })
    }
}
