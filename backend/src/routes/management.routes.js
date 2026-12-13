// Khai báo API quản lý tài khoản, năm hiện hành, báo cáo, nhật ký và nhập xuất Excel.
import express from 'express'
import { positive } from '../services/report.service.js'
import { exportReport, importWorkbook, template } from '../services/workbook.service.js'

export function managementRouter(auth, management, reports) {
  const router = express.Router()
  const handle = action => async (req,res) => res.json({ data:await action(req) })
  const workbook = action => async (req,res) => {
    const bytes = await action(req)
    res.attachment('school.xlsx').type('xlsx').send(Buffer.from(bytes))
  }
  router.use(auth.requireSession)
  router.post('/password',auth.checkOrigin,handle(req => management.change(req.user,req.body ?? {})))
  router.get('/options',handle(req => reports.options(req.user)))
  router.get('/report',handle(req => reports.report(req.user,req.query)))
  router.get('/excel',workbook(async req => exportReport(await reports.report(req.user,req.query))))
  router.use(auth.requireAdmin)
  router.get('/accounts',handle(() => management.list()))
  router.post('/accounts',handle(req => management.create(req.user.id,req.body ?? {})))
  router.put('/accounts/:id',handle(req => management.update(req.user.id,positive(req.params.id),req.body ?? {})))
  router.put('/current/:id',handle(req => management.designate(req.user.id,positive(req.params.id))))
  router.get('/logs',handle(req => reports.repository.logs(String(req.query.search ?? '').slice(0,120),positive(req.query.page ?? 1))))
  router.get('/template/:kind',workbook(req => template(req.params.kind)))
  router.post('/import/:kind',express.raw({ type:'application/octet-stream',limit:'2mb' }),
    handle(req => importWorkbook(management,req.user.id,req.params.kind,req.body,req.query.save === '1')))
  router.use((err,req,res,next) => {
    if (err.recordStatus) return res.status(err.recordStatus).json({ message:err.message })
    if (err.status === 413) return res.status(413).json({ message:'Tệp vượt quá 2 MB.' })
    if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ message:'Tên đăng nhập hoặc mã đã tồn tại.' })
    next(err)
  })
  return router
}
