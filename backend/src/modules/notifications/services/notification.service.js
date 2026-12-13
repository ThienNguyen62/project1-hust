// Tạo nội dung chuông nhắc việc và hồ sơ trên thanh công cụ theo quyền người dùng.
const schoolDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });

export class NotificationService {
  constructor(repository, dashboard) {
    this.repository = repository;
    this.dashboard = dashboard;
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
      const { year, tasks } = await this.dashboard.overview(today);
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
}
