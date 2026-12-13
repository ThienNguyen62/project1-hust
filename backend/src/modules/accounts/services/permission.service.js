// Kiểm tra các quyền được phép cấp cho GVCN và ngăn thay đổi vai trò làm mất Admin hoạt động cuối cùng.
import { recordError } from '../../../shared/errors/record-error.js';

const configurable = [
  { code: 'students.read', label: 'Xem học sinh lớp phụ trách' },
  { code: 'attendance.read', label: 'Xem điểm danh' },
  { code: 'attendance.write', label: 'Ghi và sửa điểm danh' },
  { code: 'attendance.lock', label: 'Chốt buổi điểm danh' },
  { code: 'attendance.history', label: 'Xem lịch sử điểm danh' },
];
const codes = configurable.map(({ code }) => code);
const roles = ['ADMIN', 'GVCN'];
const validPermissions = (value) => Array.isArray(value) && new Set(value).size === value.length &&
  value.every((code) => codes.includes(code));
const samePermissions = (first, second) => first.length === second.length &&
  first.every((code) => second.includes(code));

export class PermissionService {
  constructor(repository) {
    this.repository = repository;
  }

  async listRoles() {
    const [items, enabled] = await Promise.all([this.repository.listRoles(), this.repository.listEnabled('GVCN')]);
    return { roles: items.filter(({ code }) => roles.includes(code)).map((role) => ({
      ...role, fixed: role.code === 'ADMIN', permissions: role.code === 'ADMIN' ? codes : enabled,
    })), permissions: configurable };
  }

  listAccounts() {
    return this.repository.listAccounts();
  }

  async updatePermissions(actorId, role, input) {
    if (role !== 'GVCN') throw recordError(403, 'Quyền quản trị của Admin được cố định.');
    const { permissions, previousPermissions } = input ?? {};
    if (!validPermissions(permissions) || !validPermissions(previousPermissions)) {
      throw recordError(400, 'Danh sách quyền không hợp lệ.');
    }
    if (!permissions.includes('attendance.read') && permissions.some((code) => code.startsWith('attendance.'))) {
      throw recordError(400, 'Bật quyền xem điểm danh trước khi bật ghi, chốt hoặc xem lịch sử.');
    }
    const result = await this.repository.withAdminLock(actorId, async (connection) => {
      const before = (await this.repository.listEnabled(role, connection)).filter((code) => codes.includes(code));
      if (samePermissions(before, permissions)) return { role, permissions: before };
      if (!samePermissions(before, previousPermissions)) {
        throw recordError(409, 'Quyền của vai trò đã thay đổi. Tải lại trước khi lưu.');
      }
      for (const code of codes) {
        if (before.includes(code) !== permissions.includes(code)) {
          await this.repository.setPermission(connection, role, code, permissions.includes(code));
        }
      }
      await this.repository.log(connection, actorId, 'ROLE_PERMISSIONS_UPDATE', 'VAI_TRO', role,
        { permissions: before }, { permissions });
      return { role, permissions };
    });
    if (!result) throw recordError(403, 'Bạn không còn quyền quản trị.');
    return result;
  }

  async assignRole(actorId, accountId, input) {
    const { role, previousRole } = input ?? {};
    if (!Number.isInteger(accountId) || accountId < 1 || accountId > 2147483647 ||
        !roles.includes(role) || !roles.includes(previousRole)) {
      throw recordError(400, 'Tài khoản hoặc vai trò không hợp lệ.');
    }
    const result = await this.repository.withAdminLock(actorId, async (connection) => {
      const account = await this.repository.findAccount(connection, accountId);
      if (!account) throw recordError(404, 'Không tìm thấy tài khoản.');
      if (account.role === role) return account;
      if (account.role !== previousRole) throw recordError(409, 'Vai trò đã thay đổi. Tải lại trước khi lưu.');
      if (account.role === 'ADMIN' && account.status === 'ACTIVE' &&
          await this.repository.countActiveAdmins(connection) <= 1) {
        throw recordError(409, 'Phải giữ ít nhất một Admin đang hoạt động.');
      }
      await this.repository.assignRole(connection, accountId, role);
      await this.repository.log(connection, actorId, 'ACCOUNT_ROLE_UPDATE', 'TAI_KHOAN', accountId,
        { username: account.username, role: account.role }, { username: account.username, role });
      return { ...account, role };
    });
    if (!result) throw recordError(403, 'Bạn không còn quyền quản trị.');
    return result;
  }
}
