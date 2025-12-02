import React, { useState, useEffect } from 'react';

export default function Filters({ filters, setFilters }) {
  const [localSearch, setLocalSearch] = useState(filters.search || '');

  useEffect(() => {
    const id = setTimeout(() => {
      setFilters(f => ({ ...f, search: localSearch, page:1 }));
    }, 350);
    return () => clearTimeout(id);
  }, [localSearch]);

  return (
    <div className="filters">
      <select value={filters.category} onChange={e => setFilters(f => ({ ...f, category: e.target.value, page:1 }))}>
        <option value="">All Categories</option>
        <option>Electronics</option>
        <option>Home & Kitchen</option>
        <option>Footwear</option>
        <option>Stationery</option>
        <option>Outdoors</option>
      </select>

      <input placeholder="min price" type="number" value={filters.minPrice} onChange={e => setFilters(f => ({ ...f, minPrice: e.target.value, page:1 }))} style={{width:100}} />
      <input placeholder="max price" type="number" value={filters.maxPrice} onChange={e => setFilters(f => ({ ...f, maxPrice: e.target.value, page:1 }))} style={{width:100}} />

      <select value={filters.sort} onChange={e => setFilters(f => ({ ...f, sort: e.target.value, page:1 }))}>
        <option value="newest">Newest</option>
        <option value="price_asc">Price — Low to High</option>
        <option value="price_desc">Price — High to Low</option>
        <option value="popular">Most popular</option>
      </select>

      <input placeholder="Search..." value={localSearch} onChange={e => setLocalSearch(e.target.value)} />
    </div>
  );
}