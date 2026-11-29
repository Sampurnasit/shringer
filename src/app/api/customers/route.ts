import { NextRequest, NextResponse } from 'next/server';
import { getCustomers, getCustomerByPhone } from '@/lib/data/store';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const phone = searchParams.get('phone');

    if (phone) {
      const customer = await getCustomerByPhone(phone);
      if (!customer) {
        return NextResponse.json({ success: false, error: 'Customer not found' }, { status: 404 });
      }
      return NextResponse.json({ success: true, data: customer });
    }

    const customers = await getCustomers();
    return NextResponse.json({ success: true, data: customers });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
