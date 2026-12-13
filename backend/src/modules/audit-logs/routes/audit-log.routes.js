// Đọc từ khóa và số trang khi Admin tra cứu nhật ký.
import { Router } from 'express'
import { positive } from '../../../shared/validators/input.validator.js'
import { handle } from '../../../shared/http/response.js'

export function auditRouter(repository) {
  const router = Router()
  router.get('/logs', handle(req => repository.logs(String(req.query.search ?? '').slice(0, 120), positive(req.query.page ?? 1))))
  return router
}
