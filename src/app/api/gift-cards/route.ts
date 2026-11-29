import { NextRequest, NextResponse } from 'next/server';
import { createGiftCard, getGiftCards } from '@/lib/data/store';

export async function GET() {
  try {
    const cards = await getGiftCards();
    return NextResponse.json({ success: true, data: cards });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (!body.sender_name || !body.sender_phone || !body.recipient_name || !body.amount) {
      return NextResponse.json({ success: false, error: 'Missing required gift card fields' }, { status: 400 });
    }

    const card = await createGiftCard({
      sender_name: body.sender_name.trim(),
      sender_email: body.sender_email?.trim(),
      sender_phone: body.sender_phone.trim(),
      recipient_name: body.recipient_name.trim(),
      recipient_email: body.recipient_email?.trim(),
      recipient_phone: body.recipient_phone?.trim(),
      amount: Number(body.amount),
      personal_message: body.personal_message?.trim(),
    });

    return NextResponse.json({ success: true, data: card }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
