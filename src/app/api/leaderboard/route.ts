import { sql } from '@vercel/postgres';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const { name, score, country } = await request.json();
        if (!name || typeof score !== 'number') throw new Error('Invalid data');

        await sql`
      INSERT INTO leaderboard (name, score, country, created_at)
      VALUES (${name}, ${score}, ${country || '🇺🇳'}, NOW());
    `;

        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error }, { status: 500 });
    }
}

export async function GET() {
    try {
        // Get top 50
        const { rows } = await sql`SELECT * FROM leaderboard ORDER BY score DESC LIMIT 50;`;
        return NextResponse.json({ rows });
    } catch (error) {
        return NextResponse.json({ error }, { status: 500 });
    }
}
