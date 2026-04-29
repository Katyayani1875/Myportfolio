import { MongoClient, Db } from 'mongodb'

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/k-portfolio'

if (!MONGODB_URI) {
    throw new Error('Please define the MONGODB_URI environment variable inside .env.local')
}

interface CachedConnection {
    client: MongoClient
    db: Db
}

let cached: CachedConnection | null = null

export async function connectToDatabase(): Promise<CachedConnection> {
    if (cached) {
        return cached
    }

    const client = await MongoClient.connect(MONGODB_URI)
    const db = client.db()

    cached = { client, db }
    return cached
}

export async function getDatabase(): Promise<Db> {
    const { db } = await connectToDatabase()
    return db
}
