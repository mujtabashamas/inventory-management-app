import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { token } = await request.json();

    if (!token) {
      return NextResponse.json(
        { success: false, error: 'Token is required' },
        { status: 400 }
      );
    }

    // Create response
    const response = NextResponse.json({
      success: true,
      data: { message: 'Token set successfully' }
    });

    // Set HTTP-only cookie for security
    response.cookies.set('auth-token', token, {
      domain: process.env.NEXT_PUBLIC_DOMAIN,
      httpOnly: true,
      secure: process.env.NEXT_PUBLIC_ENV === 'prod',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/'
    });

    return response;
  } catch (error) {
    console.error('Set token error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to set token' },
      { status: 500 }
    );
  }
}
