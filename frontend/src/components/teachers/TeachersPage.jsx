import { useState } from 'react'
import Icon from '../shared/Icon.jsx'
import SchoolRecords from '../shared/SchoolRecords.jsx'

const fields = [
  { name: 'code', label: 'Mã giáo viên', placeholder: 'GV000 – GV999 (ví dụ: GV019)',
    pattern: 'GV[0-9]{3}', title: 'GV và đúng 3 chữ số, từ GV000 đến GV999' },
  { name: 'name', label: 'Họ và tên', maxLength: 100 },
  { name: 'email', label: 'Email', type: 'email', maxLength: 254, required: false },
  { name: 'phone', label: 'Điện thoại', type: 'tel', maxLength: 20, required: false },
]
const columns = [...fields, {
  name: 'username', label: 'Tài khoản liên kết', display: (value) => value || 'Chưa liên kết',
}]

export default function TeachersPage() {
  const [search, setSearch] = useState('')
  const keyword = search.trim().toLocaleLowerCase('vi')
  return (
    <section className="academic-years classrooms" aria-labelledby="teachers-heading">
      <SchoolRecords path="/teachers" label="giáo viên" fields={fields} columns={columns}
        toPayload={(form) => Object.fromEntries(form)} filterKey={keyword}
        filter={(row) => [row.code, row.name].some((value) => value.toLocaleLowerCase('vi').includes(keyword))}
        renderHeader={({ addButton }) => (
          <>
            <header className="classrooms-heading">
              <h1 id="teachers-heading"><Icon name="users" /> Quản lý giáo viên</h1>
              {addButton}
            </header>
            <div className="classrooms-filters">
              <label className="classrooms-search">
                <Icon name="search" />
                <input type="search" aria-label="Tìm theo mã hoặc tên giáo viên"
                  placeholder="Tìm theo mã hoặc tên giáo viên" value={search}
                  onChange={(event) => setSearch(event.target.value)} />
              </label>
            </div>
          </>
        )} />
    </section>
  )
}
