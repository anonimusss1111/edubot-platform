const SESSION_DURATION_MS = 24 * 60 * 60 * 1000;
const SESSION_LOCK_AFTER_MS = 55 * 60 * 1000;

function calculateAge(dateOfBirth, now = new Date()) {
  if (!dateOfBirth) return null;

  const birthDate = new Date(dateOfBirth);
  if (Number.isNaN(birthDate.getTime())) return null;

  let age = now.getUTCFullYear() - birthDate.getUTCFullYear();
  const monthDifference = now.getUTCMonth() - birthDate.getUTCMonth();
  const dayDifference = now.getUTCDate() - birthDate.getUTCDate();
  if (monthDifference < 0 || (monthDifference === 0 && dayDifference < 0)) age -= 1;

  return age >= 0 ? age : null;
}

function getSessionLockedAt(sessionUnlockedAt) {
  if (!sessionUnlockedAt) return null;
  const unlockedAt = new Date(sessionUnlockedAt);
  if (Number.isNaN(unlockedAt.getTime())) return null;
  return new Date(unlockedAt.getTime() + SESSION_LOCK_AFTER_MS);
}

function getSessionExpiresAt(tokenPayload) {
  if (!tokenPayload || !tokenPayload.exp) return null;
  return new Date(tokenPayload.exp * 1000);
}

function getSessionMetadata(sessionUnlockedAt, tokenPayload) {
  const sessionLockedAt = getSessionLockedAt(sessionUnlockedAt);
  const sessionExpiresAt = getSessionExpiresAt(tokenPayload);
  const now = Date.now();

  return {
    sessionLockedAt,
    sessionExpiresAt,
    requiresPassword: !sessionLockedAt || sessionLockedAt.getTime() <= now,
    requiresLogin: !sessionExpiresAt || sessionExpiresAt.getTime() <= now
  };
}

function serializeUser(user) {
  const source = typeof user.toObject === 'function' ? user.toObject() : user;
  const dateOfBirth = source.dateOfBirth || null;

  return {
    id: source._id ? source._id.toString() : source.id,
    name: source.name,
    username: source.username || '',
    email: source.email,
    role: source.role,
    avatar: source.avatar || '',
    bio: source.bio || '',
    dateOfBirth,
    age: calculateAge(dateOfBirth),
    educationInstitution: source.educationInstitution || '',
    interests: Array.isArray(source.interests) ? source.interests : [],
    identityVerification: source.identityVerification || { status: 'unverified' },
    settings: source.settings || {},
    xp: source.xp || 0,
    streak: source.streak || 0,
    lastLogin: source.lastLogin,
    createdAt: source.createdAt
  };
}

module.exports = {
  SESSION_DURATION_MS,
  SESSION_LOCK_AFTER_MS,
  calculateAge,
  getSessionLockedAt,
  getSessionExpiresAt,
  getSessionMetadata,
  serializeUser
};
