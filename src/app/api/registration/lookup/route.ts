import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const name = searchParams.get('name');
    const phone = searchParams.get('phone');

    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Mock Data
    const mockData = [
        {
            id: 1,
            brand: "리안 (Ryan)",
            code: "RYAN-1234-5678",
            product: "리안 솔로 2024",
            store: "공식 스토어",
            status: "승인완료",
            buyDate: "2024-05-15",
            regDate: "2024-05-20"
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
