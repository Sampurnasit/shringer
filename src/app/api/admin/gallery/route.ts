import { NextRequest, NextResponse } from 'next/server';
import {
  getAllGalleryAdmin,
  createGalleryItem,
  deleteGalleryItem,
} from '@/lib/data/store';

export async function GET() {
  try {
    const gallery = await getAllGalleryAdmin();
    return NextResponse.json({ success: true, data: gallery });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (!body.title || !body.category || !body.image_url) {
      return NextResponse.json({ success: false, error: 'Title, category, and image URL required' }, { status: 400 });
    }

    const newItem = await createGalleryItem({
      ...body,
      is_before_after: Boolean(body.is_before_after),
      display_order: 0,
      is_active: true,
    });

    return NextResponse.json({ success: true, data: newItem }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ success: false, error: 'Gallery ID is required' }, { status: 400 });
    }

    const deleted = await deleteGalleryItem(id);
    return NextResponse.json({ success: deleted });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
