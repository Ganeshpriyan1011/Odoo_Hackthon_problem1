import React from 'react';
import { Link } from 'react-router-dom';
export default function ProductCard({p}){
  return (
    <div className="card">
      <Link to={'/product/' + p._id}><img src={p.images?.[0] || 'https://images.unsplash.com/photo-1542293787938-c9e299b880f2?auto=format&fit=crop&w=800&q=60'} alt={p.title} /></Link>
      <div className="card-body">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start'}}>
          <div>
            <div className="card-title">{p.title}</div>
            <div className="small">{p.category}</div>
          </div>
          <div style={{textAlign:'right'}}>
            <div style={{fontWeight:800}}>₹ {p.price}</div>
            <div className="small">Posted</div>
          </div>
        </div>
        <div style={{display:'flex', justifyContent:'space-between', marginTop:8}}>
          <Link to={'/product/' + p._id} className="small">View</Link>
          <div className="small">❤️</div>
        </div>
      </div>
    </div>
  )
}
