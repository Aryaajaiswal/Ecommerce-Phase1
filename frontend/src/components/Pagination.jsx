import React from 'react';

export default function Pagination({ meta, onPage }) {
  if (!meta || !meta.totalPages) return null;
  const { page, totalPages } = meta;
  const pages = [];
  const start = Math.max(1, page - 2);
  const end = Math.min(totalPages, page + 2);
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <div className="pagination">
      <button disabled={page<=1} onClick={()=> onPage(page-1)}>Prev</button>
      {start > 1 && <button onClick={()=> onPage(1)}>1</button>}
      {start > 2 && <span>...</span>}
      {pages.map(p=> <button key={p} onClick={()=> onPage(p)} style={{fontWeight: p===page?700:400}}>{p}</button>)}
      {end < totalPages-1 && <span>...</span>}
      {end < totalPages && <button onClick={()=> onPage(totalPages)}>{totalPages}</button>}
      <button disabled={page>=totalPages} onClick={()=> onPage(page+1)}>Next</button>
    </div>
  );
}