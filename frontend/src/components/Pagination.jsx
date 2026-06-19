function buildPageList(current, last) {
  const pages = [];
  const window = 1;
  for (let p = 1; p <= last; p++) {
    if (p === 1 || p === last || Math.abs(p - current) <= window) {
      pages.push(p);
    } else if (pages[pages.length - 1] !== "...") {
      pages.push("...");
    }
  }
  return pages;
}

export default function Pagination({ currentPage, lastPage, total, perPage, onChange }) {
  if (lastPage <= 1) return null;
  const pages = buildPageList(currentPage, lastPage);
  const start = (currentPage - 1) * perPage + 1;
  const end = Math.min(currentPage * perPage, total);

  return (
    <div className="pagination">
      <span>
        Showing {start}–{end} of {total}
      </span>
      <div className="pages">
        <button
          className="page-btn"
          disabled={currentPage === 1}
          onClick={() => onChange(currentPage - 1)}
        >
          ‹
        </button>
        {pages.map((p, i) =>
          p === "..." ? (
            <span key={`dots-${i}`} style={{ padding: "0 4px" }}>
              …
            </span>
          ) : (
            <button
              key={p}
              className={`page-btn ${p === currentPage ? "active" : ""}`}
              onClick={() => onChange(p)}
            >
              {p}
            </button>
          )
        )}
        <button
          className="page-btn"
          disabled={currentPage === lastPage}
          onClick={() => onChange(currentPage + 1)}
        >
          ›
        </button>
      </div>
    </div>
  );
}
