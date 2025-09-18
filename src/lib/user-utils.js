/**
 * User utility functions
 * 
 * NOTE: These are temporary utilities to handle missing backend fields
 * TODO: Remove these once backend properly returns user.role in auth responses
 */

/**
 * Determines user role based on email (temporary solution)
 * This is needed because backend User entity has role field but doesn't return it in login/getMe responses
 * 
 * @param {Object} user - User object from backend
 * @returns {string} - 'admin' or 'user'
 */
export const determineUserRole = (user) => {
  // If backend eventually returns role field, use it
  if (user?.role) {
    return user.role;
  }

  // Temporary: Determine role based on email
  // Update this list to add more admin emails
  const adminEmails = [
    'admin@example.com',
    'user@example.com',
    'user@example.com'
  ];

  return adminEmails.includes(user?.email?.toLowerCase()) ? 'admin' : 'user';
};

/**
 * Checks if user is admin
 * @param {Object} user - User object from backend
 * @returns {boolean}
 */
export const isUserAdmin = (user) => {
  return determineUserRole(user) === 'admin';
};

/**
 * Normalizes user object to include missing fields from backend
 * @param {Object} user - User object from backend
 * @returns {Object} - Normalized user object
 */
export const normalizeUser = (user) => {
  if (!user) return null;

  return {
    ...user,
    role: determineUserRole(user),
    // Backend returns 'avatar' but entity has 'image'
    avatar: user.avatar || user.image || null,
    // Ensure consistent field naming
    username: user.username || `${user.firstName || ''} ${user.lastName || ''}`.trim()
  };
};