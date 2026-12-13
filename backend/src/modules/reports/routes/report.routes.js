// Lấy bộ lọc, bảng chuyên cần và tệp Excel theo cùng phạm vi truy cập.
import { Router } from 'express'
import { handle, workbook } from '../../../shared/http/response.js'
import { exportReport } from '../../excel/services/export.service.js'

export function reportRouter(reports) {
  const router = Router()
  router.get('/options', handle(req => reports.options(req.user)))
  router.get('/report', handle(req => reports.report(req.user, req.query)))
  router.get('/excel', workbook(async req => exportReport(await reports.report(req.user, req.query))))
  return router
}
