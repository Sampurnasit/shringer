import { NextRequest, NextResponse } from 'next/server';
import {
  createAppointment,
  getAppointments,
  updateAppointmentStatus,
  rescheduleAppointment,
} from '@/lib/data/store';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status') as any;
    const appointments = await getAppointments(status);
    return NextResponse.json({ success: true, data: appointments });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch appointments' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Input Validation
    if (!body.customer_name || !body.customer_phone || !body.service_id || !body.preferred_date || !body.preferred_time_slot) {
      return NextResponse.json(
        { success: false, error: 'Missing required appointment fields' },
        { status: 400 }
      );
    }

    const appointment = await createAppointment({
      customer_name: body.customer_name.trim(),
      customer_phone: body.customer_phone.trim(),
      customer_email: body.customer_email?.trim(),
      service_id: body.service_id,
      service_name: body.service_name,
      category_name: body.category_name,
      preferred_date: body.preferred_date,
      preferred_time_slot: body.preferred_time_slot,
      notes: body.notes?.trim(),
    });

    return NextResponse.json({ success: true, data: appointment }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to create appointment' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, action, status, admin_notes, new_date, new_slot } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: 'Appointment ID is required' }, { status: 400 });
    }

    if (action === 'reschedule') {
      const updated = await rescheduleAppointment(id, new_date, new_slot, admin_notes);
      return NextResponse.json({ success: true, data: updated });
    }

    if (status) {
      const updated = await updateAppointmentStatus(id, status, admin_notes);
      return NextResponse.json({ success: true, data: updated });
    }

    return NextResponse.json({ success: false, error: 'Invalid update action' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to update appointment' },
      { status: 500 }
    );
  }
}
