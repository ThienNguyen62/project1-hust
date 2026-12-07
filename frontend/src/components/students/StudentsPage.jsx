import { useState } from 'react'
import SchoolRecords from '../shared/SchoolRecords.jsx'
import Icon from '../shared/Icon.jsx'
import EnrollmentDialog from './EnrollmentDialog.jsx'

const genderOptions = [
  { value: '', text: 'Chọn giới tính' },
  ...['Nam', 'Nữ', 'Khác'].map((value) => ({ value, text: value })),
]
const fields = [
  { name: 'code', label: 'Mã học sinh', maxLength: 12, placeholder: 'HS-2026-0001',
    pattern: '[Hh][Ss]-[0-9]{4}-(?!0000)[0-9]{4}',
    title: 'Nhập mã dạng HS-2026-0001, với số thứ tự từ 0001 đến 9999.' },
  { name: 'name', label: 'Họ và tên', maxLength: 100 },
  { name: 'birthDate', label: 'Ngày sinh', type: 'date', min: '1000-01-01',
    display: (value) => value.split('-').reverse().join('/') },
  { name: 'gender', label: 'Giới tính', options: genderOptions },
  { name: 'address', label: 'Địa chỉ', maxLength: 250, required: false, display: (value) => value || '—' },
]

function toPayload(form) {
  return Object.fromEntries(form.entries())
}

export default function StudentsPage() {
  const [search, setSearch] = useState('')
  const [student, setStudent] = useState(null)
  const keyword = search.trim().toLocaleLowerCase('vi')

  return (
    <section className="academic-years classrooms" aria-labelledby="students-heading">
      <SchoolRecords path="/students" label="học sinh" fields={fields} toPayload={toPayload}
        pageSize={10} filterKey={keyword}
        renderRowActions={(row) => <button type="button" onClick={() => setStudent(row)}>Xếp lớp</button>}
        filter={(row) => [row.code, row.name].some((value) => value.toLocaleLowerCase('vi').includes(keyword))}
        renderHeader={({ addButton }) => (
          <>
            <header className="classrooms-heading">
              <h1 id="students-heading"><Icon name="users" /> Quản lý học sinh</h1>
              {addButton}
            </header>
            <div className="classrooms-filters">
              <label className="classrooms-search">
                <Icon name="search" />
                <input type="search" aria-label="Tìm theo mã hoặc tên học sinh"
                  placeholder="Tìm theo mã hoặc tên học sinh" value={search}
                  onChange={(event) => setSearch(event.target.value)} />
              </label>
            </div>
          </>
        )} />
      {student && <EnrollmentDialog student={student} onClose={() => setStudent(null)} />}
    </section>
  )
}
