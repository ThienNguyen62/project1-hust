// Băm mật khẩu và xác minh thông tin đăng nhập của tài khoản đang hoạt động.
import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const deriveKey = promisify(scrypt);

const hashPattern = /^scrypt\$([0-9a-f]{32})\$([0-9a-f]{128})$/;
const fallbackSalt = '00000000000000000000000000000000';
const fallbackHash = '0'.repeat(128);

export async function hashPassword(password) {
  const salt = randomBytes(16).toString('hex');
  const key = await deriveKey(password, salt, 64);
  return ['scrypt', salt, key.toString('hex')].join('$');
}

export class AuthService {
  constructor(accountRepository) {
    this.accountRepository = accountRepository;
  }

  async verifyCredentials({ username, password }) {
    if (typeof username !== 'string' || typeof password !== 'string') {
      return null;
    }

    const normalizedUsername = username.trim();

    if (
      !normalizedUsername ||
      normalizedUsername.length > 100 ||
      !password ||
      password.length > 1024
    ) {
      return null;
    }

    const account = await this.accountRepository.findByUsername(
      normalizedUsername,
    );

    const match = account?.passwordHash?.match(hashPattern);
    const salt = match?.[1] ?? fallbackSalt;
    const expectedHash = Buffer.from(match?.[2] ?? fallbackHash, 'hex');
    const actualHash = await deriveKey(password, salt, expectedHash.length);
    const passwordMatches = timingSafeEqual(actualHash, expectedHash);

    if (!match || !passwordMatches || account.status !== 'ACTIVE') {
      return null;
    }

    return Object.defineProperty({
      id: account.id,
      username: account.username,
      role: account.role,
    }, 'verifiedHash', { value: account.passwordHash });
  }
}
