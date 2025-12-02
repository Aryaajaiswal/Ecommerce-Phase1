import React from 'react';

export default function ProductCard({ product }) {
  return (
    <div className="card">
      <img className="img" src={product.images?.[0] || '/placeholder.png'} alt={product.title} />
      <h3 style={{marginTop:8}}>{product.title}</h3>
      <div style={{color:'#6b7280', fontSize:13}}>{product.category}</div>
      <div style={{marginTop:8, display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div style={{fontWeight:600}}>₹{product.price}</div>
        <div style={{fontSize:13, color:'#b45309'}}>{product.rating || '—'}</div>
      </div>
    </div>
  );
}