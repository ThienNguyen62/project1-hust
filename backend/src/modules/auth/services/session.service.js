// Tạo, tra cứu và thu hồi phiên đăng nhập trong MySQL bằng mã phiên đã băm.
import { createHash, randomBytes } from 'node:crypto';
import { getPool } from '../../../config/database.js';

export const sessionLifetime = 8 * 60 * 60 * 1000;
const digest = id => createHash('sha256').update(id).digest();

export async function startSession(user) {
  const id = randomBytes(32).toString('hex');
  const [result] = await getPool().execute(`
    INSERT INTO PHIEN_DANG_NHAP (TaiKhoanID,MaPhienBam,TaoLuc,HetHanLuc)
    SELECT TaiKhoanID,?,UTC_TIMESTAMP(3),UTC_TIMESTAMP(3)+INTERVAL 8 HOUR
    FROM TAI_KHOAN WHERE TaiKhoanID=? AND BINARY MatKhauBam=? AND TrangThai='ACTIVE'
      AND MaVaiTro=? AND TenDangNhap=? FOR SHARE`,
    [digest(id), user.id, user.verifiedHash, user.role, user.username]);
  return result.affectedRows ? id : null;
}

export async function getSession(id) {
  if (!id) return null;
  const [[row]] = await getPool().execute(`SELECT TaiKhoanID accountId FROM PHIEN_DANG_NHAP
    WHERE MaPhienBam=? AND ThuHoiLuc IS NULL AND HetHanLuc>UTC_TIMESTAMP(3)`, [digest(id)]);
  return row;
}

export async function endSession(id) {
  if (id) await getPool().execute(`UPDATE PHIEN_DANG_NHAP SET ThuHoiLuc=UTC_TIMESTAMP(3)
    WHERE MaPhienBam=? AND ThuHoiLuc IS NULL`, [digest(id)]);
}

export async function revokeAll(db, id) {
  await db.execute(`UPDATE PHIEN_DANG_NHAP SET ThuHoiLuc=UTC_TIMESTAMP(3)
    WHERE TaiKhoanID=? AND ThuHoiLuc IS NULL AND HetHanLuc>UTC_TIMESTAMP(3)`, [id]);
}
