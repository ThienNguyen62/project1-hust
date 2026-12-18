import test from 'node:test'
import assert from 'node:assert/strict'
import { chooseYear, schoolDay } from '../../backend/src/modules/academics/services/current-year.service.js'
import { AcademicYearService } from '../../backend/src/modules/academics/services/academic-year.service.js'

const early = { id: 2, startDate: '2025-09-01', endDate: '2026-12-31', designated: 1 }
const late = { id: 3, startDate: '2026-01-01', endDate: '2027-05-31' }
const day = '2026-05-01'
test('027 inclusive dates', () => {
  for (const d of [early.startDate, early.endDate]) assert.equal(chooseYear([early], d), early)
})
test('028 Vietnam midnight', () => {
  assert.equal(schoolDay(new Date('2026-12-31T16:59Z')), '2026-12-31')
  assert.equal(schoolDay(new Date('2026-12-31T17:00Z')), '2027-01-01')
})
test('032 retain selection', () => assert.equal(chooseYear([late, early], day), early))
test('033 expired selection', () => {
  const expired = { ...early, id: 1, endDate: '2025-12-01' }
  assert.equal(chooseYear([expired, { ...early, designated: 0 }, late], day), late)
})
test('034 stable tie', () => {
  const years = [{ ...late, id: 2 }, late]
  for (let i = 0; i < 2; i++) assert.equal(chooseYear(years.reverse(), day), late)
})
test('035 no eligible year', () => {
  assert.equal(chooseYear([early], '2027-01-01'), null)
  assert.equal(chooseYear([], day), null)
})
test('leap year, minimum duration and term boundaries', async () => {
  const service = new AcademicYearService({ save: input => input })
  for (const startDate of ['2028-02-29', '2028-12-31']) {
    const {data} = await service.save({ code: '2028-2029', startDate, endDate: '2029-01-01' })
    const [a,b] = data.semesters
    assert.equal(a.startDate, startDate)
    assert.equal(b.endDate, '2029-01-01')
    assert.equal(Date.parse(b.startDate) - Date.parse(a.endDate), 86400000)
  }
})
