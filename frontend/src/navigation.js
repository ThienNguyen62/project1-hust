export const home = { href: '#/', label: 'Trang chủ', icon: 'home' }
export const academicYears = { href: '#/tac-vu/1', label: 'Quản lý năm học', icon: 'calendar' }
export const classrooms = { href: '#/tac-vu/2', label: 'Quản lý lớp học', icon: 'book' }
export const students = { href: '#/tac-vu/3', label: 'Quản lý học sinh', icon: 'users' }
export const teachers = { href: '#/tac-vu/4', label: 'Quản lý giáo viên', icon: 'users' }
export const homeroom = { href: '#/tac-vu/5', label: 'Phân công chủ nhiệm', icon: 'clipboard' }
export const userPermissions = { href: '#/tac-vu/6', label: 'Phân quyền người dùng', icon: 'users' }
export const permissionItems = [
  { href: '#/tac-vu/6/vai-tro', label: 'Danh sách vai trò', icon: 'clipboard' },
  { href: '#/tac-vu/6/tai-khoan', label: 'Phân cấp cho tài khoản', icon: 'user' },
]
export const tasks = [
  academicYears,
  classrooms,
  students,
  teachers,
  homeroom,
  userPermissions,
]
export const utilities = { href: '#/tien-ich', label: 'Tiện ích', icon: 'grid' }
export const utilityItems = [
  { href: '#/tien-ich/1', label: 'Chức năng 1', icon: 'grid' },
  { href: '#/tien-ich/2', label: 'Chức năng 2', icon: 'grid' },
]
export const pages = [home, ...tasks, ...permissionItems, utilities, ...utilityItems]
