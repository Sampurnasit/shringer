import { NextRequest, NextResponse } from 'next/server';
import {
  getAllServicesAdmin,
  createService,
  updateService,
  deleteService,
} from '@/lib/data/store';

export async function GET() {
  try {
    const services = await getAllServicesAdmin();
    return NextResponse.json({ success: true, data: services });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (!body.name || !body.category_id) {
      return NextResponse.json({ success: false, error: 'Name and Category are required' }, { status: 400 });
    }

    const slug = body.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const newService = await createService({
      ...body,
      slug: body.slug || slug,
      price: body.price ? Number(body.price) : null,
      duration_minutes: body.duration_minutes ? Number(body.duration_minutes) : 60,
      is_featured: Boolean(body.is_featured),
      is_bridal_special: Boolean(body.is_bridal_special),
      is_wellness: Boolean(body.is_wellness),
      is_active: true,
      display_order: 0,
    });

    return NextResponse.json({ success: true, data: newService }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...updates } = body;
    if (!id) {
      return NextResponse.json({ success: false, error: 'Service ID is required' }, { status: 400 });
    }

    const updated = await updateService(id, updates);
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
      return NextResponse.json({ success: false, error: 'Service ID is required' }, { status: 400 });
    }

    const deleted = await deleteService(id);
    return NextResponse.json({ success: deleted });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
