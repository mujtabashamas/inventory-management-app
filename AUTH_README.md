# INVENTORY Authentication System

A complete Next.js 15 authentication system with email verification, password reset, and JWT-based authentication.

## 🚀 Features

### Authentication Features
- ✅ User Registration with email verification
- ✅ User Login with JWT tokens
- ✅ Password reset via email
- ✅ Email verification system
- ✅ Protected routes and API endpoints
- ✅ Role-based access control
- ✅ Account lockout after failed login attempts
- ✅ Secure password hashing with bcrypt
- ✅ Token expiration and refresh

### Frontend Features
- ✅ Responsive authentication pages
- ✅ Form validation and error handling
- ✅ Loading states and user feedback
- ✅ Context-based state management
- ✅ Protected route components
- ✅ Gradient-themed UI matching hero design

### Backend Features
- ✅ RESTful API endpoints
- ✅ MongoDB integration with Mongoose
- ✅ JWT middleware for route protection
- ✅ Email service integration
- ✅ Comprehensive error handling
- ✅ Security best practices

## 📁 File Structure

```
src/
├── app/
│   ├── (auth)/                     # Auth route group
│   │   ├── layout.js              # Auth layout with gradient background
│   │   ├── login/page.js          # Login page
│   │   ├── register/page.js       # Registration page
│   │   ├── forgot-password/page.js # Forgot password page
│   │   ├── reset-password/page.js # Password reset page
│   │   └── email-verification/page.js # Email verification page
│   ├── api/auth/                  # Authentication API routes
│   │   ├── login/route.js         # Login endpoint
│   │   ├── register/route.js      # Registration endpoint
│   │   ├── forgot-password/route.js # Forgot password endpoint
│   │   ├── reset-password/route.js # Password reset endpoint
│   │   ├── verify-email/route.js  # Email verification endpoint
│   │   └── resend-verification/route.js # Resend verification endpoint
│   ├── api/user/
│   │   └── profile/route.js       # Protected user profile endpoint
│   ├── dashboard/page.js          # Protected dashboard page
│   ├── unauthorized/page.js       # Access denied page
│   └── layout.js                  # Root layout with AuthProvider
├── components/
│   └── ProtectedRoute.jsx         # Protected route wrapper component
├── contexts/
│   └── AuthContext.js             # Authentication context provider
├── lib/
│   ├── auth.js                    # JWT middleware and auth utilities
│   ├── db.js                      # MongoDB connection
│   ├── email.js                   # Email service functions
│   └── tokens.js                  # Token generation utilities
├── models/
│   └── User.js                    # User model schema
└── .env.example                   # Environment variables template
```

## 🛠️ Setup Instructions

### 1. Install Dependencies

```bash
npm install bcryptjs jsonwebtoken mongoose nodemailer
```

### 2. Environment Variables

Copy `.env.example` to `.env.local` and configure:

```bash
cp .env.example .env.local
```

Required environment variables:
```env
# Database
MONGODB_URI=mongodb://localhost:27017/inventory_db

# JWT Secret (generate with: openssl rand -base64 64)
JWT_SECRET=your-super-secret-jwt-key-here

# Application URL
NEXT_PUBLIC_BASE_URL=http://localhost:3000

# Email Configuration (choose one)
EMAIL_SERVICE=gmail
EMAIL_USER=user@example.com
EMAIL_PASS=your-app-password
EMAIL_FROM=user@example.com
```

### 3. Email Service Setup

#### Gmail Setup:
1. Enable 2-factor authentication
2. Generate App Password: https://myaccount.google.com/apppasswords
3. Use app password in EMAIL_PASS

#### SendGrid Setup:
```env
EMAIL_SERVICE=sendgrid
SENDGRID_API_KEY=your-sendgrid-api-key
```

#### Mailgun Setup:
```env
EMAIL_SERVICE=mailgun
MAILGUN_SMTP_USER=user@example.com
MAILGUN_SMTP_PASS=your-mailgun-smtp-password
```

### 4. Database Setup

Start MongoDB locally or use MongoDB Atlas:

```bash
# Local MongoDB
mongod

# Or use MongoDB Atlas connection string
MONGODB_URI=mongodb+srv://user:password@cluster.example.com/inventory_db
```

## 📱 Usage Examples

### Frontend Usage

#### Using Authentication Context

```jsx
'use client';
import { useAuth } from '@/contexts/AuthContext';

export default function MyComponent() {
  const { user, login, logout, loading, isAuthenticated } = useAuth();

  const handleLogin = async () => {
    const result = await login('user@example.com', 'password');
    if (result.success) {
      console.log('Login successful');
    } else {
      console.error(result.message);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {isAuthenticated ? (
        <div>
          <p>Welcome, {user.firstName}!</p>
          <button onClick={logout}>Logout</button>
        </div>
      ) : (
        <button onClick={handleLogin}>Login</button>
      )}
    </div>
  );
}
```

#### Protected Routes

```jsx
import ProtectedRoute from '@/components/ProtectedRoute';

export default function AdminPage() {
  return (
    <ProtectedRoute allowedRoles={['admin']}>
      <div>Admin-only content</div>
    </ProtectedRoute>
  );
}
```

### Backend Usage

#### Protected API Routes

```javascript
import { withAuth } from '@/lib/auth';

async function handler(request) {
  const user = request.user; // Available due to withAuth
  
  return NextResponse.json({
    message: 'Protected data',
    userId: user._id
  });
}

// Protect route for all authenticated users
export const GET = withAuth(handler);

// Protect route for specific roles
export const POST = withAuth(handler, { roles: ['admin', 'manager'] });
```

#### Manual Authentication Check

```javascript
import { getAuthenticatedUser } from '@/lib/auth';

export async function GET(request) {
  const user = await getAuthenticatedUser(request);
  
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  
  // Use authenticated user
  return NextResponse.json({ user });
}
```

## 🔒 API Endpoints

### Authentication Endpoints

| Endpoint | Method | Description | Body |
|----------|--------|-------------|------|
| `/api/auth/register` | POST | Register new user | `{ firstName, lastName, email, password }` |
| `/api/auth/login` | POST | Login user | `{ email, password }` |
| `/api/auth/forgot-password` | POST | Request password reset | `{ email }` |
| `/api/auth/reset-password` | POST | Reset password | `{ token, password }` |
| `/api/auth/verify-email` | POST | Verify email address | `{ token }` |
| `/api/auth/resend-verification` | POST | Resend verification email | `{ email }` |

### Protected Endpoints

| Endpoint | Method | Description | Headers |
|----------|--------|-------------|---------|
| `/api/user/profile` | GET | Get user profile | `Authorization: Bearer <token>` |

## 🔐 Security Features

### Password Security
- Minimum 8 characters required
- Bcrypt hashing with salt rounds: 12
- Password change tracking

### Account Security
- Email verification required
- Account lockout after 5 failed login attempts
- 2-hour lockout duration
- JWT token expiration (7 days)

### Token Security
- Secure random token generation
- Token expiration for password reset (1 hour)
- Token expiration for email verification (24 hours)
- JWT secret-based signing

### API Security
- CORS protection
- Rate limiting ready
- Input validation
- Error message sanitization

## 🎨 UI Components

### Auth Pages
- Consistent gradient branding
- Form validation with error states
- Loading indicators
- Responsive design
- Accessibility features

### Layout Features
- Gradient background matching hero section
- Centered card design
- Mobile-responsive
- Error and success states

## 🚦 Authentication Flow

### Registration Flow
1. User fills registration form
2. Form validation on frontend
3. API validates and creates user
4. Verification email sent
5. User clicks verification link
6. Email marked as verified
7. User can now login

### Login Flow
1. User enters credentials
2. API validates credentials
3. JWT token generated and returned
4. Token stored in localStorage
5. User redirected to dashboard
6. Protected routes check token

### Password Reset Flow
1. User requests password reset
2. Reset email sent with token
3. User clicks reset link
4. New password form displayed
5. Password updated in database
6. User can login with new password

## 🧪 Testing

### Test User Registration
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe", 
    "email": "john@example.com",
    "password": "REDACTED"
  }'
```

### Test Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "REDACTED"
  }'
```

### Test Protected Endpoint
```bash
curl -X GET http://localhost:3000/api/user/profile \
  -H "Authorization: Bearer <your-jwt-token>"
```

## 🔧 Customization

### Adding Custom Fields
Update the User model in `src/models/User.js`:

```javascript
// Add custom fields to schema
customField: {
  type: String,
  required: false
}
```

### Custom Email Templates
Modify templates in `src/lib/email.js`:

```javascript
const templates = {
  welcome: {
    subject: 'Welcome to INVENTORY!',
    html: `<h1>Welcome ${firstName}!</h1>`
  }
};
```

### Role-Based Access
Add custom roles to User model:

```javascript
role: {
  type: String,
  enum: ['user', 'admin', 'manager', 'supervisor'],
  default: 'user'
}
```

## 🐛 Troubleshooting

### Common Issues

1. **Email not sending**
   - Check email service credentials
   - Verify EMAIL_SERVICE environment variable
   - Check spam folder
   - Enable "Less secure app access" for Gmail (or use App Password)

2. **JWT token invalid**
   - Check JWT_SECRET is set
   - Verify token hasn't expired
   - Clear localStorage and re-login

3. **Database connection failed**
   - Check MongoDB is running
   - Verify MONGODB_URI format
   - Check network connectivity

4. **CORS errors**
   - Check NEXT_PUBLIC_BASE_URL matches your domain
   - Verify API routes are properly configured

### Debug Mode

Enable debug logging by setting:
```env
NODE_ENV=development
```

## 🚀 Production Deployment

### Environment Variables
- Set strong JWT_SECRET
- Use production MongoDB URI
- Configure production email service
- Set NEXT_PUBLIC_BASE_URL to your domain

### Security Checklist
- [ ] Strong JWT secret (64+ characters)
- [ ] HTTPS enabled
- [ ] Environment variables secured
- [ ] Email service configured
- [ ] Database secured
- [ ] CORS configured
- [ ] Rate limiting enabled

## 📝 License

This authentication system is part of the INVENTORY project. All rights reserved.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support with the authentication system:
- Check this documentation
- Review error logs
- Test with provided curl commands
- Contact the development team

---

**Note**: This authentication system provides a solid foundation for secure user management. Remember to regularly update dependencies and review security practices.
