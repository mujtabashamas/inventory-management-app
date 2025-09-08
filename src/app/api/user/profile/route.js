import { NextResponse } from 'next/server';
import { withAuth } from '@/lib/auth';

async function handler(request) {
  const user = request.user; // Available due to withAuth middleware

  return NextResponse.json({
    message: 'Profile retrieved successfully',
    user: {
      _id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      fullName: `${user.firstName} ${user.lastName}`,
      email: user.email,
      role: user.role,
      isEmailVerified: user.isEmailVerified,
      profile: user.profile || {},
      preferences: user.preferences || {}
    }
  });
}

// Export protected route handlers
export const GET = withAuth(handler);

// Example of role-based protection
// export const GET = withAuth(handler, { roles: ['admin', 'manager'] });
