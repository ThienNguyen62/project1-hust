// Đổi mật khẩu cá nhân và quản lý tài khoản giáo viên theo quyền Admin.
import { Router } from 'express'
import { positive } from '../../../shared/validators/input.validator.js'
import { handle } from '../../../shared/http/response.js'

export function accountRouter(auth, accounts) {
  const router = Router()
  router.post('/password', auth.checkOrigin, handle(req => accounts.change(req.user, req.body ?? {})))
  router.use('/accounts', auth.requireAdmin)
  router.get('/accounts', handle(() => accounts.list()))
  router.post('/accounts', handle(req => accounts.create(req.user.id, req.body ?? {})))
  router.put('/accounts/:id', handle(req => accounts.update(req.user.id, positive(req.params.id), req.body ?? {})))
  return router
}
