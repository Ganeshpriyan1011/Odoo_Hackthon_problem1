import React, {useEffect, useState} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
export default function MyListings(){
  const [products,setProducts]=useState([]); const nav = useNavigate();
  useEffect(()=>{ load(); },[]);
  async function load(){
    // If your backend supports /products?ownerId=..., use that. For now, load all and filter client-side by user id after fetching /auth/me
    const res = await axios.get((import.meta.env.VITE_API_URL||'/api') + '/products');
    setProducts(res.data.products || []);
  }
  async function handleDelete(id){
    if(!confirm('Delete this product?')) return;
    const token = localStorage.getItem('token');
    try{
      await axios.delete((import.meta.env.VITE_API_URL||'/api')+'/products/'+id, { headers:{ Authorization:'Bearer '+token }});
      load();
    }catch(e){ alert('Delete failed'); }
  }
  return (
    <div className="container">
      <h3>My Listings</h3>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <button onClick={()=>nav('/add')} className="btn btn-add">+ Add New</button>
      </div>
      <div style={{marginTop:12}} className="product-grid">
        {products.map(p=> (
          <div key={p._id} className="card">
            <img src={p.images?.[0]||'https://via.placeholder.com/300x180'} alt={p.title} />
            <div className="card-body">
              <div><strong>{p.title}</strong></div>
              <div>₹ {p.price}</div>
              <div style={{display:'flex', gap:8, marginTop:8}}>
                <button onClick={()=>nav('/add')} className="btn btn-update">Edit</button>
                <button className="btn btn-remove" onClick={()=>handleDelete(p._id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
