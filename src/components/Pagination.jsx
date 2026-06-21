import { ChevronLeft, ChevronRight } from 'lucide-react'

function Pagination({ pagination, onPageChange }) {
  if (!pagination || pagination.last_page <= 1) return null

  return (
    <nav className="pagination" aria-label="Pagination">
      <button
        aria-label="Page precedente"
        disabled={pagination.current_page <= 1}
        onClick={() => onPageChange(pagination.current_page - 1)}
        type="button"
      >
        <ChevronLeft size={18} />
      </button>
      <span>
        Page <strong>{pagination.current_page}</strong> sur {pagination.last_page}
      </span>
      <button
        aria-label="Page suivante"
        disabled={pagination.current_page >= pagination.last_page}
        onClick={() => onPageChange(pagination.current_page + 1)}
        type="button"
      >
        <ChevronRight size={18} />
      </button>
    </nav>
  )
}

export default Pagination
