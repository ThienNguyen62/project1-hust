// Cung cấp mẫu Excel và tiếp nhận tệp tối đa 2 MB để kiểm tra hoặc lưu.
import express from 'express'
import { handle, workbook } from '../../../shared/http/response.js'
import { template, importWorkbook } from '../services/import.service.js'

export function importRouter(permissions) {
  const router = express.Router()
  router.get('/template/:kind', workbook(req => template(req.params.kind)))
  router.post('/import/:kind', express.raw({ type: 'application/octet-stream', limit: '2mb' }),
    handle(req => importWorkbook(permissions, req.user.id, req.params.kind, req.body, req.query.save === '1')))
  return router
}
