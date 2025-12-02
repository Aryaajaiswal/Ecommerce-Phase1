import React, { useEffect, useState, useRef } from 'react';
import ProductCard from './components/ProductCard';
import Filters from './components/Filters';
import Pagination from './components/Pagination';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function App(){
  const [filters, setFilters] = useState({ page:1, limit:20, category:'', minPrice:'', maxPrice:'', sort:'newest', search:'' });
  const [data, setData] = useState({ data: [], meta: { page:1, total:0, totalPages:0 }});
  const [loading, setLoading] = useState(false);
  const abortRef = useRef(null);

  useEffect(()=> {
    async function load(){
      if (abortRef.current) abortRef.current.abort();
      const ctrl = new AbortController();
      abortRef.current = ctrl;
      setLoading(true);
      try {
        const params = new URLSearchParams();
        Object.entries(filters).forEach(([k,v]) => { if (v !== '' && v !== null) params.set(k, v) });
        const res = await fetch(`${API_BASE}/api/products?` + params.toString(), { signal: ctrl.signal });
        if (!res.ok) throw new Error('Failed');
        const json = await res.json();
        setData(json);
      } catch (err) {
        if (err.name !== 'AbortError') console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
    return ()=> { if (abortRef.current) abortRef.current.abort(); }
  }, [filters]);

  return (
    <div className="container">
      <header className="header">
        <h1>Phase-1 E-commerce</h1>
      </header>

      <Filters filters={filters} setFilters={setFilters} />

      {loading ? <div>Loading...</div> : (
        <>
          <div className="grid">
            {data.data.map(p => <ProductCard key={p._id} product={p} />)}
          </div>
          <Pagination meta={data.meta} onPage={(page)=> setFilters(f => ({ ...f, page }))} />
        </>
      )}
    </div>
  );
}