// Tổng hợp số liệu trang chủ, thông tin hồ sơ và nhắc việc theo vai trò của người dùng.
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

  async header(user, today = schoolDate.format(new Date())) {
    const admin = user.role === 'ADMIN';
    const profile = await this.repository.profile(user.id);
    const sessions = admin || (user.role === 'GVCN' && user.permissions.includes('attendance.read'))
      ? await this.repository.reminders(today, admin ? null : user.id) : [];
    const notices = sessions.map(row => ({
      kind: 'attendance',
      title: row.code + (row.status === 'OPEN' ? ' chưa chốt điểm danh' : ' chưa ghi điểm danh'),
      detail: row.day + (row.shift === 'AM' ? ' · Buổi sáng' : ' · Buổi chiều'),
    }));
    if (admin) {
      const { year, tasks } = await this.overview(today);
      if (!year) notices.push({ kind: 'year', title: 'Chưa có năm học hiện hành', detail: 'Chọn năm học để xem tổng quan' });
      if (tasks?.noHomeroom.length) notices.push({
        kind: 'homeroom', title: tasks.noHomeroom.length + ' lớp chưa có GVCN', detail: 'Năm học ' + year.code,
      });
      if (tasks?.unassigned.length) notices.push({
        kind: 'students', title: tasks.unassigned.length + ' học sinh chưa xếp lớp', detail: 'Năm học ' + year.code,
      });
    }
    return { profile, notices, username: user.username, role: user.role };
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
    const trendStart = new Date(`${today}T00:00:00Z`);
    trendStart.setUTCDate(trendStart.getUTCDate() - 6);
    const trend = daily.filter(({ day }) => day >= trendStart.toISOString().slice(0, 10));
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
      attendance: { ...totals, trend },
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
