import { NextRequest, NextResponse } from 'next/server';
import { createEnquiry, getEnquiries, updateEnquiryStatus } from '@/lib/data/store';

export async function GET() {
  try {
    const enquiries = await getEnquiries();
    return NextResponse.json({ success: true, data: enquiries });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (!body.full_name || !body.phone || !body.message) {
      return NextResponse.json({ success: false, error: 'Missing required enquiry fields' }, { status: 400 });
    }

    const enquiry = await createEnquiry({
      enquiry_type: body.enquiry_type || 'general',
      full_name: body.full_name.trim(),
      phone: body.phone.trim(),
      email: body.email?.trim(),
      subject: body.subject?.trim(),
      message: body.message.trim(),
    });

    return NextResponse.json({ success: true, data: enquiry }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, status, admin_notes } = body;
    if (!id || !status) {
      return NextResponse.json({ success: false, error: 'Missing id or status' }, { status: 400 });
    }

    const updated = await updateEnquiryStatus(id, status, admin_notes);
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
