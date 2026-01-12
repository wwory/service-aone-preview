import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    const body = await request.json();
    console.log("Registration received:", body);

    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return NextResponse.json({
        success: true,
        message: "정품등록이 완료되었습니다."
    });
}
