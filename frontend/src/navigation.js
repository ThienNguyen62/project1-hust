export const home = { href: '#/', label: 'Trang chủ', icon: 'home' }
export const academicYears = { href: '#/tac-vu/1', label: 'Quản lý năm học', icon: 'calendar' }
export const classrooms = { href: '#/tac-vu/2', label: 'Quản lý lớp học', icon: 'book' }
export const students = { href: '#/tac-vu/3', label: 'Quản lý học sinh', icon: 'users' }
export const attendance = { href: '#/diem-danh', label: 'Quản lý điểm danh', icon: 'clipboard' }
export const teachers = { href: '#/tac-vu/4', label: 'Quản lý giáo viên', icon: 'users' }
export const homeroom = { href: '#/tac-vu/5', label: 'Phân công chủ nhiệm', icon: 'clipboard' }
export const userPermissions = { href: '#/tac-vu/6', label: 'Phân quyền người dùng', icon: 'users' }
export const permissionItems = [
  { href: '#/tac-vu/6/vai-tro', label: 'Danh sách vai trò', icon: 'clipboard' },
  { href: '#/tac-vu/6/tai-khoan', label: 'Phân cấp cho tài khoản', icon: 'user' },
]
export const accounts = { href: '#/tai-khoan', label: 'Quản lý tài khoản', icon: 'users' }
export const password = { href: '#/mat-khau', label: 'Đổi mật khẩu', icon: 'user' }
export const tasks = [
  academicYears,
  classrooms,
  students,
  teachers,
  homeroom,
  accounts,
  userPermissions,
]
export const utilities = { href: '#/tien-ich', label: 'Tiện ích', icon: 'grid' }
export const utilityItems = [
  { href: '#/tien-ich/1', label: 'Báo cáo chuyên cần', icon: 'grid' },
  { href: '#/tien-ich/2', label: 'Nhập Excel', icon: 'book', admin:true },
  { href: '#/tien-ich/3', label: 'Nhật ký thao tác', icon: 'clipboard', admin:true },
]
export const pages = [home, password, ...tasks, ...permissionItems, utilities, ...utilityItems, attendance]

// Trang chủ đứng riêng. Giữ thứ tự utilityItems cho Dashboard hiện tại.
const [reports, importExcel, logs] = utilityItems
export { reports }

export const navigationGroups = [
  { id: 'school', label: 'Nhà trường', icon: 'school', children: [academicYears, classrooms] },
  { id: 'students', label: 'Học sinh', icon: 'book', children: [students, attendance, reports] },
  { id: 'teachers', label: 'Giáo viên', icon: 'users', children: [teachers, homeroom] },
  {
    id: 'administration',
    label: 'Quản trị hệ thống',
    icon: 'key',
    children: [
      accounts,
      { id: 'permissions', page: userPermissions, children: permissionItems },
      logs,
    ],
  },
  { id: 'utilities', label: utilities.label, icon: utilities.icon, children: [importExcel] },
]
