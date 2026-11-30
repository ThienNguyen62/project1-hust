import { randomBytes } from 'node:crypto';

export const sessionLifetime = 8 * 60 * 60 * 1000;
const sessions = new Map();

export function startSession(accountId) {
  const now = Date.now();
  for (const [id, session] of sessions) {
    if (session.expiresAt <= now) sessions.delete(id);
  }
  if (sessions.size >= 1000) return null;

  const id = randomBytes(32).toString('hex');
  sessions.set(id, { accountId, expiresAt: now + sessionLifetime });
  return id;
}

export function getSession(id) {
  const session = sessions.get(id);
  if (!session || session.expiresAt <= Date.now()) {
    sessions.delete(id);
    return null;
  }
  return session;
}

export function endSession(id) {
  sessions.delete(id);
}
