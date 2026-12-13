// Tiếp nhận yêu cầu chọn năm học hiện hành của Admin.
import { Router } from 'express'
import { positive } from '../../../shared/validators/input.validator.js'
import { handle } from '../../../shared/http/response.js'

export function currentYearRouter(service) {
  const router = Router()
  router.put('/current/:id', handle(req => service.designate(req.user.id, positive(req.params.id))))
  return router
}
