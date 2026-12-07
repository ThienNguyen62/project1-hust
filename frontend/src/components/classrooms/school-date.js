const schoolDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' })

export function defaultClassDate(year) {
  if (!year) return ''
  const today = schoolDate.format(new Date())
  if (today < year.startDate) return year.startDate
  return today > year.endDate ? year.endDate : today
}

export function displaySchoolDate(date) {
  return date.split('-').reverse().join('/')
}
