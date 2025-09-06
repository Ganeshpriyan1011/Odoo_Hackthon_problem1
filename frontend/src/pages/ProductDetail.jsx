import React, {useEffect, useState} from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
export default function ProductDetail(){
  const { id } = useParams(); const [p,setP]=useState(null);
  useEffect(()=>{ axios.get((import.meta.env.VITE_API_URL||'/api') + '/products/'+id).then(r=>setP(r.data.product)).catch(()=>{}); },[id]);
  if(!p) return <div className="container">Loading...</div>;
  return (
    <div className="container">
      <div style={{display:'flex', gap:18, alignItems:'flex-start', flexWrap:'wrap'}}>
        <div style={{flex:'1 1 420px'}}>
          <img src={p.images?.[0]||'https://via.placeholder.com/800x400'} alt={p.title} style={{width:'100%', maxHeight:420, objectFit:'cover', borderRadius:12}} />
        </div>
        <div style={{flex:'1 1 320px'}}>
          <h2>{p.title}</h2>
          <div className="small">Category: {p.category}</div>
          <div style={{fontWeight:800, fontSize:20, marginTop:8}}>₹ {p.price}</div>
          <p style={{marginTop:12}}>{p.description}</p>
          <div style={{display:'flex', gap:8, marginTop:12}}>
            <button className="btn btn-primary" onClick={async ()=>{
              const token = localStorage.getItem('token');
              if(!token) return alert('Please login first');
              await axios.post((import.meta.env.VITE_API_URL||'/api')+'/cart', { productId: p._id }, { headers:{ Authorization:'Bearer '+token }});
              alert('Added to cart');
            }}>Add to Cart</button>
            <button className="btn btn-ghost" onClick={()=>history.back()}>Back</button>
          </div>
        </div>
      </div>
    </div>
  )
}
