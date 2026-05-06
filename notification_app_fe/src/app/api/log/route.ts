import { NextResponse } from 'next/server';
import Log from '@/utils/logger';

export async function POST(request: Request) {
    try {
        const { stack, level, pkg, message } = await request.json();
        
        // Execute the actual logger on the server side to bypass CORS
        await Log(stack, level, pkg, message);
        
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Server proxy logging failed:", error);
        return NextResponse.json({ error: 'Server Error' }, { status: 500 });
    }
}
