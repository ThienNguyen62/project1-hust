// Ghép các module dùng chung đường dẫn /api/management và giới hạn nhóm thao tác quản trị.
import { workbook } from '../shared/http/response.js'
import { exportHomeroom } from './excel/services/export.service.js'
import { Router } from 'express'
import { accountRouter } from './accounts/routes/account.routes.js'
import { reportRouter } from './reports/routes/report.routes.js'
import { importRouter } from './excel/routes/import.routes.js'
import { auditRouter } from './audit-logs/routes/audit-log.routes.js'
import { currentYearRouter } from './academics/routes/current-year.routes.js'

export function managementRouter({ auth, classrooms, accounts, reports, permissions, logs, currentYear }) {
  const router = Router()
  router.use(auth.requireSession)
  router.use(accountRouter(auth, accounts))
  router.use(reportRouter(reports))
  router.use(auth.requireAdmin)
  router.get('/homeroom/excel', workbook(req => exportHomeroom(classrooms, req.query)))
  router.use(currentYearRouter(currentYear))
  router.use(auditRouter(logs))
  router.use(importRouter(permissions))
  router.use((err,req,res,next) => {
    if (err.recordStatus) return res.status(err.recordStatus).json({ message:err.message })
    if (err.status === 413) return res.status(413).json({ message:'Tệp vượt quá 2 MB.' })
    if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ message:'Tên đăng nhập hoặc mã đã tồn tại.' })
    next(err)
  })
  return router
}
