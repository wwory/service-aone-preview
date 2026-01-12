import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const name = searchParams.get('name');
    const phone = searchParams.get('phone');

    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Mock Data - Exchange requests
    const mockData = [
        {
            requestId: "EX-2024-001",
            name: "홍길동",
            product: "리안 솔로 2024",
            status: "접수완료",
            requestDate: "2024-12-15"
        }
    ];

    if (name === "홍길동") {
        return NextResponse.json({
            success: true,
            data: mockData
        });
    }

    return NextResponse.json({
        success: true,
        data: []
    });
}
