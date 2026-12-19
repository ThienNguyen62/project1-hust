// Tổng hợp sĩ số, tỷ lệ chuyên cần và các việc cần xử lý trên trang chủ Admin.
const schoolDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });
const attendanceKeys = ['present', 'excused', 'unexcused'];

function groupSessions(sessions, status) {
  const byClass = new Map();
  for (const { classroomId, code, name, shift } of sessions.filter((row) => row.status === status)) {
    if (!byClass.has(classroomId)) byClass.set(classroomId, { id: classroomId, code, name, shifts: [] });
    byClass.get(classroomId).shifts.push(shift);
  }
  return [...byClass.values()];
}

export class DashboardService {
  constructor(repository) {
    this.repository = repository;
  }

  async overview(today = schoolDate.format(new Date())) {
    const data = await this.repository.findOverview(today);
    if (!data) return { today, year: null };
    const { year, asOf, classrooms, unassigned, sessions, attendance } = data;
    const daily = attendance.map(({ day, ...counts }) => ({
      day, ...Object.fromEntries(attendanceKeys.map((key) => [key, Number(counts[key])])),
    }));
    const totals = Object.fromEntries(attendanceKeys.map((key) =>
      [key, daily.reduce((total, row) => total + row[key], 0)]));
    function recent(days) {
      const start = new Date(`${today}T00:00:00Z`);
      start.setUTCDate(start.getUTCDate() - days + 1);
      const first = start.toISOString().slice(0, 10);
      return daily.filter(({ day }) => day >= first && day <= today);
    }
    const grades = [10, 11, 12].map((grade) => {
      const rows = classrooms.filter((row) => row.grade === grade);
      return { grade, classrooms: rows.length, students: rows.reduce((total, row) => total + row.size, 0) };
    });
    const planned = groupSessions(sessions, 'PLANNED');
    const open = groupSessions(sessions, 'OPEN');
    return {
      today, year, asOf,
      counts: {
        classrooms: classrooms.length,
        students: grades.reduce((total, row) => total + row.students, 0),
        teachers: new Set(classrooms.map(({ teacherCode }) => teacherCode).filter(Boolean)).size,
      },
      grades,
      membership: data.membership,
      attendance: { ...totals, trend: recent(7), trend30: recent(30) },
      todaySessions: {
        total: sessions.length,
        recorded: sessions.filter(({ status }) => status !== 'PLANNED').length,
        locked: sessions.filter(({ status }) => status === 'LOCKED').length,
      },
      tasks: {
        planned, open, unassigned,
        noHomeroom: classrooms.filter(({ homeroomAssignmentId }) => !homeroomAssignmentId)
          .map(({ id, code, name }) => ({ id, code, name })),
      },
    };
  }
}
