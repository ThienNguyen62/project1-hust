import { ensure } from '../../../shared/validators/input.validator.js'

const calendar = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' })
export const schoolDay = (now = new Date()) => calendar.format(now)
export const ongoing = (year, day) => year.startDate <= day && day <= year.endDate

export function chooseYear(years, day) {
  const valid = years.filter(year => ongoing(year, day))
  return valid.find(year => year.designated) ?? valid.sort((a, b) =>
    b.startDate.localeCompare(a.startDate) || b.id - a.id)[0] ?? null
}

export class CurrentYearService {
  constructor(permissions) { this.repo = permissions }

  async lock(db) {
    const [years] = await db.query(`
      SELECT NamHocID id, MaNamHoc code, HienHanh designated, GhiChu note,
        CAST(TuNgay AS CHAR) startDate, CAST(DenNgay AS CHAR) endDate
      FROM NAM_HOC ORDER BY NamHocID FOR UPDATE`)
    return years
  }

  async sync(db, actor, years, requested) {
    const today = schoolDay()
    const oldId = years.find(y => y.designated)?.id ?? null
    const selected = requested ? years.find(y => y.id === requested) : chooseYear(years, today)
    if (requested) {
      ensure(selected, 'Năm học không tồn tại.', 404)
      ensure(ongoing(selected, today), 'Chỉ được đặt năm học đang diễn ra làm hiện hành.', 409)
    }
    const id = selected?.id ?? null
    if (oldId === id) return id
    if (oldId) await db.execute('UPDATE NAM_HOC SET HienHanh=0 WHERE NamHocID=?', [oldId])
    if (id) await db.execute('UPDATE NAM_HOC SET HienHanh=1 WHERE NamHocID=?', [id])
    await this.repo.log(db, actor, requested ? 'SET_CURRENT_YEAR' : 'AUTO_SET_CURRENT_YEAR',
      'NAM_HOC', id ?? oldId, oldId, id)
    return id
  }

  designate(actor, id) {
    return this.repo.runAsAdmin(actor, async db => this.sync(db, actor, await this.lock(db), id))
  }

  // A login may also be triggered by a teacher. Only the date rule can run here.
  async onLogin(actor) {
    const db = await this.repo.getPool().getConnection()
    try {
      await db.beginTransaction()
      await this.sync(db, actor, await this.lock(db))
      await db.commit()
    } catch (error) {
      await db.rollback()
      throw error
    } finally {
      db.release()
    }
  }
}
