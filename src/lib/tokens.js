import crypto from 'crypto';

// Generate a secure random verification token
export function generateVerificationToken() {
  return crypto.randomBytes(32).toString('hex');
}

// Generate a secure random reset token
export function generateResetToken() {
  return crypto.randomBytes(32).toString('hex');
}

// Generate a secure random session token
export function generateSessionToken() {
  return crypto.randomBytes(48).toString('hex');
}

// Generate a secure random API key
export function generateApiKey() {
  const prefix = 'sk_';
  const randomString = crypto.randomBytes(24).toString('base64')
    .replace(/[+/=]/g, '') // Remove problematic characters
    .substring(0, 32);
  
  return prefix + randomString;
}

// Hash a token for secure storage
export function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

// Verify a token against its hash
export function verifyToken(token, hash) {
  const tokenHash = hashToken(token);
  return crypto.timingSafeEqual(
    Buffer.from(tokenHash, 'hex'),
    Buffer.from(hash, 'hex')
  );
}

// Generate a time-based one-time password (TOTP) secret
export function generateTOTPSecret() {
  return crypto.randomBytes(20).toString('base32');
}
