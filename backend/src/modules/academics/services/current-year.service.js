// Chuyển năm học hiện hành và ghi nhật ký trong cùng giao dịch quản trị.
import { ensure } from '../../../shared/validators/input.validator.js'

export class CurrentYearService {
  constructor(permissions) { this.repo = permissions }

  async designate(actor, id) {
    return this.repo.runAsAdmin(actor, async db => {
      const [years] = await db.query('SELECT NamHocID id, HienHanh active FROM NAM_HOC ORDER BY NamHocID FOR UPDATE')
      ensure(years.some(year => year.id === id), 'Năm học không tồn tại.', 404)
      await db.query('UPDATE NAM_HOC SET HienHanh=0 WHERE HienHanh=1')
      await db.execute('UPDATE NAM_HOC SET HienHanh=1 WHERE NamHocID=?',[id])
      await this.repo.log(db, actor, 'SET_CURRENT_YEAR','NAM_HOC',id,years.find(y => y.active)?.id ?? null,id)
      return id
    })
  }
}
