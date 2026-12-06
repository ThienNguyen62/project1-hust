export const home = { href: '#/', label: 'Trang chủ', icon: 'home' }
export const academicYears = { href: '#/tac-vu/1', label: 'Quản lý năm học', icon: 'calendar' }
export const classrooms = { href: '#/tac-vu/2', label: 'Quản lý lớp học', icon: 'book' }
export const students = { href: '#/tac-vu/3', label: 'Quản lý học sinh', icon: 'users' }
export const tasks = [
  academicYears,
  classrooms,
  students,
  { href: '#/tac-vu/4', label: 'Chức năng 4', icon: 'chart' },
  { href: '#/tac-vu/5', label: 'Chức năng 5', icon: 'clipboard' },
]
export const utilities = { href: '#/tien-ich', label: 'Tiện ích', icon: 'grid' }
export const pages = [home, ...tasks, utilities]
