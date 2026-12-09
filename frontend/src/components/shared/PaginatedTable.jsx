import { useState } from 'react'

const PAGE_SIZE = 10

export default function PaginatedTable({ rows, filterKey, className, children }) {
  const [selection, setSelection] = useState({ filterKey, page: 1 })
  if (selection.filterKey !== filterKey) setSelection({ filterKey, page: 1 })
  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE))
  const page = Math.min(pages, selection.filterKey === filterKey ? selection.page : 1)
  const offset = (page - 1) * PAGE_SIZE
  const shown = rows.slice(offset, offset + PAGE_SIZE)
  const goTo = (number) => setSelection({ filterKey, page: number })

  return <>
    <div className={className}>{children(shown)}</div>
    {pages > 1 && <footer className="records-pagination">
      <span>Hiển thị {offset + 1}–{offset + shown.length} / {rows.length}</span>
      <nav aria-label="Phân trang bảng">
        <button type="button" aria-label="Trang trước" disabled={page === 1} onClick={() => goTo(page - 1)}>‹</button>
        {Array.from({ length: pages }, (_, index) => index + 1).map((number) => (
          <button type="button" key={number} aria-label={`Trang ${number}`}
            aria-current={number === page ? 'page' : undefined} onClick={() => goTo(number)}>{number}</button>
        ))}
        <button type="button" aria-label="Trang sau" disabled={page === pages} onClick={() => goTo(page + 1)}>›</button>
      </nav>
    </footer>}
  </>
}
