export const home = { href: '#/', label: 'Trang chủ', icon: 'home' }
export const academicYears = { href: '#/tac-vu/1', label: 'Quản lý năm học', icon: 'calendar' }
export const classrooms = { href: '#/tac-vu/2', label: 'Quản lý lớp học', icon: 'book' }
export const students = { href: '#/tac-vu/3', label: 'Quản lý học sinh', icon: 'users' }
export const teachers = { href: '#/tac-vu/4', label: 'Quản lý giáo viên', icon: 'users' }
export const homeroom = { href: '#/tac-vu/5', label: 'Phân công chủ nhiệm', icon: 'clipboard' }
export const tasks = [
  academicYears,
  classrooms,
  students,
  teachers,
  homeroom,
]
export const utilities = { href: '#/tien-ich', label: 'Tiện ích', icon: 'grid' }
export const pages = [home, ...tasks, utilities]
