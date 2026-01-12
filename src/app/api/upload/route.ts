import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    return NextResponse.json({
        success: true,
        url: "/uploads/mock-receipt.jpg",
        message: "파일이 업로드되었습니다."
    });
}
