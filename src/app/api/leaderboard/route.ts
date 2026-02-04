import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: Request) {
    try {
        const { name, score, country } = await request.json();
        if (!name || typeof score !== 'number') throw new Error('Invalid data');

        const { error } = await supabase
            .from('leaderboard')
            .insert([{ name, score, country }]);

        if (error) throw error;

        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error }, { status: 500 });
    }
}

export async function GET() {
    try {
        // Get top 50
        const { data, error } = await supabase
            .from('leaderboard')
            .select('*')
            .order('score', { ascending: false })
            .limit(50);

        if (error) throw error;

        return NextResponse.json({ rows: data });
    } catch (error) {

        // Fallback if supabase isn't configured yet so UI doesn't crash
        return NextResponse.json({ rows: [] });
    }
}
