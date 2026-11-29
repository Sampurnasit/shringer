import { NextRequest, NextResponse } from 'next/server';
import {
  getAllTestimonialsAdmin,
  createTestimonial,
  deleteTestimonial,
} from '@/lib/data/store';

export async function GET() {
  try {
    const testimonials = await getAllTestimonialsAdmin();
    return NextResponse.json({ success: true, data: testimonials });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (!body.author_name || !body.review_text) {
      return NextResponse.json({ success: false, error: 'Author name and review text required' }, { status: 400 });
    }

    const newTestimonial = await createTestimonial({
      ...body,
      rating: body.rating ? Number(body.rating) : 5,
      is_featured: Boolean(body.is_featured),
      is_verified: true,
      review_date: new Date().toISOString().split('T')[0],
    });

    return NextResponse.json({ success: true, data: newTestimonial }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ success: false, error: 'Testimonial ID is required' }, { status: 400 });
    }

    const deleted = await deleteTestimonial(id);
    return NextResponse.json({ success: deleted });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
