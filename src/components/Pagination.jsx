function Pagination({
  currentPage,
  totalPages,
  itemsPerPage,
  itemsPerPageOptions,
  onItemsPerPageChange,
  onPrevious,
  onNext,
}) {
  return (
    <div className="pagination">
      <button
        type="button"
        className="pagination-button"
        onClick={onPrevious}
        disabled={currentPage === 1}
      >
        Previous
      </button>
      <div className="pagination-status">
        Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
      </div>
      <div className="page-size">
        <label htmlFor="page-size-select">Items per page</label>
        <select
          id="page-size-select"
          value={itemsPerPage}
          onChange={(event) => onItemsPerPageChange(Number(event.target.value))}
        >
          {itemsPerPageOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
      <button
        type="button"
        className="pagination-button"
        onClick={onNext}
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </div>
  )
}

export default Pagination
