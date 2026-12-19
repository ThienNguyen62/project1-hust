import test from 'node:test'
import assert from 'node:assert/strict'
import { DashboardService } from '../../backend/src/modules/dashboard/services/dashboard.service.js'
import { ReportService } from '../../backend/src/modules/reports/services/report.service.js'

test('Dashboard · no matching year', async () => {
  const dashboard = new DashboardService({ findOverview: async () => null })
  const today = '2026-01-02'
  assert.deepEqual(await dashboard.overview(today), { today, year: null })
})

test('Dashboard · 7/30 days across years and session grouping', async () => {
  const dates = ['2025-12-03','2025-12-04','2025-12-26','2025-12-27','2026-01-02','2026-01-03']
  const dashboard = new DashboardService({
    findOverview: async () => ({
      classrooms: [],
      sessions: ['AM','PM'].map(shift => ({ classroomId: 1, status: 'OPEN', shift })),
      attendance: dates.map(day => ({ day, present: '2', excused: '0', unexcused: '1' }))
    })
  })
  const { attendance, tasks, todaySessions } = await dashboard.overview('2026-01-02')
  assert.deepEqual(attendance.trend.map(row => row.day), dates.slice(3,5))
  assert.deepEqual(attendance.trend30.map(row => row.day), dates.slice(1,5))
  assert.equal(attendance.trend[0].present, 2)
  assert.deepEqual(todaySessions, { total: 2, recorded: 2, locked: 0 })
  assert.equal(tasks.open.length, 1)
  assert.deepEqual(tasks.open[0].shifts, ['AM','PM'])
})

const query = { year: 1, from: '2026-09-01', to: '2026-09-02' }
const admin = { role: 'ADMIN' }
const options = async () => ({
  classes: [{ yearId: 1, startDate: query.from, endDate: query.to }]
})

test('F6 · merge transfers by student code, keep namesakes separate', async () => {
  const row = { grade: 10, code: 'HS-2026-0001', name: 'An', shift: 'AM', classroom: 'A',
    day: query.from, mark: 'P' }
  const reports = new ReportService({ options, records: async () => [
    row, { ...row, classroom: 'B', day: query.to, mark: 'U' },
    { ...row, code: 'HS-2026-0002', mark: 'E' }
  ] })
  const data = await reports.report(admin,query)
  assert.equal(data.students.length,3)
  assert.equal(data.individuals.length,2)
  assert.equal(data.individuals.find(item => item.code === row.code).rate,50)
  assert.equal(data.total.rate,33.33)
})

test('F6 · reject invalid dates and missing permission before reading records', async () => {
  const reports = new ReportService({ options })
  for (const from of ['2026-02-30','2026-08-31','2026-09-03']) {
    await assert.rejects(reports.report(admin,{ ...query, from }), { recordStatus: 400 })
  }
  await assert.rejects(reports.report({ role: 'GVCN', permissions: [] },query), { recordStatus: 403 })
})
