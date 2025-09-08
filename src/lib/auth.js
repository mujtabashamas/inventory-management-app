import jwt from 'jsonwebtoken';
import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import User from '@/models/User';

// Middleware to verify JWT tokens
export async function verifyAuth(request) {
  try {
    const authHeader = request.headers.get('Authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return {
        error: 'Access token is required',
        status: 401
      };
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    // Verify JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Connect to database
    await connectDB();
    
    // Get user from database
    const user = await User.findById(decoded.userId);
    
    if (!user) {
      return {
        error: 'User not found',
        status: 401
      };
    }

    if (!user.isActive) {
      return {
        error: 'Account is deactivated',
        status: 401
      };
    }

    if (!user.isEmailVerified) {
      return {
        error: 'Email not verified',
        status: 401
      };
    }

    // Check if password was changed after token was issued
    if (user.passwordChangedAt) {
      const changedTimestamp = parseInt(user.passwordChangedAt.getTime() / 1000, 10);
      if (decoded.iat < changedTimestamp) {
        return {
          error: 'Password was changed. Please log in again.',
          status: 401
        };
      }
    }

    return {
      user: {
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        isEmailVerified: user.isEmailVerified,
        profile: user.profile,
        preferences: user.preferences
      },
      token: decoded
    };

  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return {
        error: 'Invalid token',
        status: 401
      };
    }
    
    if (error.name === 'TokenExpiredError') {
      return {
        error: 'Token has expired',
        status: 401
      };
    }

    console.error('Auth verification error:', error);
    return {
      error: 'Authentication failed',
      status: 500
    };
  }
}

// Middleware to check if user has required role
export function requireRole(requiredRoles = []) {
  return (user) => {
    if (!Array.isArray(requiredRoles)) {
      requiredRoles = [requiredRoles];
    }
    
    if (requiredRoles.length === 0) {
      return true; // No role requirement
    }
    
    return requiredRoles.includes(user.role);
  };
}

// Helper function to create protected route handler
export function withAuth(handler, options = {}) {
  return async (request, context) => {
    const authResult = await verifyAuth(request);
    
    if (authResult.error) {
      return NextResponse.json(
        { message: authResult.error },
        { status: authResult.status }
      );
    }

    // Check role requirements
    if (options.roles && options.roles.length > 0) {
      const hasRequiredRole = requireRole(options.roles)(authResult.user);
      if (!hasRequiredRole) {
        return NextResponse.json(
          { message: 'Insufficient permissions' },
          { status: 403 }
        );
      }
    }

    // Add user to request for use in handler
    request.user = authResult.user;
    request.token = authResult.token;

    return handler(request, context);
  };
}

// Extract user from request (for use in API routes)
export async function getAuthenticatedUser(request) {
  const authResult = await verifyAuth(request);
  
  if (authResult.error) {
    return null;
  }
  
  return authResult.user;
}

// Validate request has valid authentication
export async function validateAuth(request) {
  const authResult = await verifyAuth(request);
  return !authResult.error;
}
