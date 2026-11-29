import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    // Default master admin credentials for New Shringer
    if (
      (email === 'admin@newshringer.in' || email === 'anjali_basak70@yahoo.com') &&
      (password === 'Admin@1987' || password === 'NewShringer@2024')
    ) {
      const response = NextResponse.json({
        success: true,
        user: { email, name: 'Mrs. Anjali Basak / Admin', role: 'superadmin' },
      });

      // Set auth cookie
      response.cookies.set('newshringer_admin_session', 'authenticated_admin', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7, // 7 days
      });

      return response;
    }

    return NextResponse.json(
      { success: false, error: 'Invalid email or password' },
      { status: 401 }
    );
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true, message: 'Logged out successfully' });
  response.cookies.delete('newshringer_admin_session');
  return response;
}
