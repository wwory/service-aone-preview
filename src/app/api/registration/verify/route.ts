import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { brand, code } = body;

        // Simulate delay
        await new Promise(resolve => setTimeout(resolve, 600));

        if (!brand || !code) {
            return NextResponse.json({ success: false, message: "브랜드와 정품코드를 입력해주세요." }, { status: 400 });
        }

        // Mock Validation Logic
        // In a real app, check DB. 
        // For now, accept any code longer than 5 chars.
        if (code.length < 6) {
            return NextResponse.json({ success: false, valid: false, message: "유효하지 않은 정품코드입니다. 다시 확인해주세요." });
        }

        return NextResponse.json({
            success: true,
            valid: true,
            message: "정품인증이 완료되었습니다."
        });

    } catch (error) {
        return NextResponse.json({ success: false, message: "Server Error" }, { status: 500 });
    }
}
