// Xử lý đăng nhập, đăng xuất và kiểm tra phiên, vai trò, quyền truy cập trước khi cho phép thao tác.
import { endSession, getSession, sessionLifetime, startSession } from '../services/session.service.js';

const cookieName = 'school_session';
const attempts = new Map();
const attemptWindow = 15 * 60 * 1000;
let nextCleanup = 0;

function readSessionId(req) {
  return /(?:^|;\s*)school_session=([0-9a-f]{64})(?=;|$)/.exec(req.headers.cookie ?? '')?.[1];
}

function cookieOptions(req) {
  return { httpOnly: true, sameSite: 'lax', secure: req.secure, path: '/api' };
}

export function createAuthController(authService, accountRepository, clientOrigin, permissionRepository, currentYear) {
  function checkOrigin(req, res, next) {
    if (req.get('Origin') !== clientOrigin) {
      return res.status(403).json({ message: 'Nguồn yêu cầu không hợp lệ.' });
    }
    next();
  }

  async function login(req, res) {
    const { username, password } = req.body ?? {};
    if (typeof username !== 'string' || !username.trim() || username.trim().length > 100 ||
        typeof password !== 'string' || !password || password.length > 1024) {
      return res.status(400).json({ message: 'Vui lòng nhập tên đăng nhập và mật khẩu hợp lệ.' });
    }

    const now = Date.now();
    if (now >= nextCleanup) {
      for (const [address, attempt] of attempts) {
        if (attempt.expiresAt <= now) attempts.delete(address);
      }
      nextCleanup = now + 60_000;
    }
    const address = req.ip;
    let attempt = attempts.get(address);
    if (!attempt || attempt.expiresAt <= now) {
      if (!attempt && attempts.size >= 1000) {
        return res.status(429).json({ message: 'Quá nhiều yêu cầu. Vui lòng thử lại sau.' });
      }
      attempt = { count: 0, expiresAt: now + attemptWindow };
      attempts.set(address, attempt);
    }
    if (attempt.count >= 10) {
      res.set('Retry-After', String(Math.ceil((attempt.expiresAt - now) / 1000)));
      return res.status(429).json({ message: 'Bạn đã thử quá nhiều lần. Vui lòng thử lại sau.' });
    }
    attempt.count++;

    const user = await authService.verifyCredentials({ username, password });
    if (!user) {
      return res.status(401).json({ message: 'Không thể đăng nhập bằng thông tin đã nhập.' });
    }
    await currentYear.onLogin(user.id);
    await endSession(readSessionId(req));
    const id = await startSession(user);
    if (!id) return res.status(503).json({ message: 'Máy chủ đang bận. Vui lòng thử lại sau.' });
    res.cookie(cookieName, id, { ...cookieOptions(req), maxAge: sessionLifetime });
    return res.json({ data: user });
  }

  async function requireSession(req, res, next) {
    res.set('Cache-Control', 'no-store');
    const id = readSessionId(req);
    const session = await getSession(id);
    const user = session ? await accountRepository.findActiveById(session.accountId) : null;
    if (!user || !await getSession(id)) {
      await endSession(id);
      return res.status(401).json({ message: 'Vui lòng đăng nhập lại.' });
    }
    let permissions = [];
    if (user.role === 'GVCN') {
      try {
        permissions = await permissionRepository.listEnabled(user.role);
      } catch (error) {
        // A database awaiting migration never grants configurable permissions.
        if (error.code !== 'ER_NO_SUCH_TABLE') throw error;
      }
    }
    req.user = { ...user, permissions };
    next();
  }

  function requireAdmin(req, res, next) {
    if (req.user.role !== 'ADMIN') {
      return res.status(403).json({ message: 'Bạn không có quyền truy cập chức năng này.' });
    }
    if (['GET', 'HEAD'].includes(req.method)) return next();
    return checkOrigin(req, res, next);
  }

  function requirePermission(code) {
    return (req, res, next) => {
      if (req.user.role === 'ADMIN' || req.user.permissions.includes(code)) return next();
      return res.status(403).json({ message: 'Vai trò của bạn chưa được cấp quyền thực hiện thao tác này.' });
    };
  }

  async function logout(req, res) {
    await endSession(readSessionId(req));
    res.clearCookie(cookieName, cookieOptions(req));
    return res.sendStatus(204);
  }

  return { checkOrigin, login, requireSession, requireAdmin, requirePermission, logout };
}
