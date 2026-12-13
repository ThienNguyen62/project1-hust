// Kiểm tra điều kiện đầu vào và chuyển mã trong URL thành số nguyên hợp lệ.
import { recordError } from '../errors/record-error.js'

export function ensure(ok, message, status = 400) {
  if (!ok) throw Object.assign(new Error(message), { recordStatus: status })
}

export function positive(value) {
  ensure(/^[1-9]\d{0,8}$/.test(String(value)) && ['number','string'].includes(typeof value), 'Mã không hợp lệ.')
  return Number(value)
}

export function readId(value) {
  if (typeof value !== 'string' || !/^[1-9]\d*$/.test(value) || Number(value) > 2147483647) {
    throw recordError(400, 'ID không hợp lệ.');
  }
  return Number(value);
}
