import { NextRequest, NextResponse } from 'next/server';
import {
  getAllOffersAdmin,
  createOffer,
  updateOffer,
  deleteOffer,
} from '@/lib/data/store';

export async function GET() {
  try {
    const offers = await getAllOffersAdmin();
    return NextResponse.json({ success: true, data: offers });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (!body.title || !body.description) {
      return NextResponse.json({ success: false, error: 'Title and description required' }, { status: 400 });
    }

    const newOffer = await createOffer({
      ...body,
      is_active: body.is_active !== false,
      terms_conditions: body.terms_conditions || [],
      applicable_services: body.applicable_services || [],
    });

    return NextResponse.json({ success: true, data: newOffer }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...updates } = body;
    if (!id) {
      return NextResponse.json({ success: false, error: 'Offer ID is required' }, { status: 400 });
    }

    const updated = await updateOffer(id, updates);
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ success: false, error: 'Offer ID is required' }, { status: 400 });
    }

    const deleted = await deleteOffer(id);
    return NextResponse.json({ success: deleted });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
