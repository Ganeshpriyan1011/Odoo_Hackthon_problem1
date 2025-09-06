import React, {useEffect, useState} from 'react';
import axios from 'axios';
export default function CartPage(){
  const [cart,setCart]=useState({items:[]});
  useEffect(()=>{ load(); },[]);
  async function load(){ const token = localStorage.getItem('token'); if(!token) return; const res = await axios.get((import.meta.env.VITE_API_URL||'/api') + '/cart', { headers:{ Authorization:'Bearer '+token }}); setCart(res.data.cart || {items:[]}); }
  return (
    <div className="container">
      <h3>Cart</h3>
      {cart.items.length===0 && <div className="small">No items in cart</div>}
      <div style={{marginTop:12, display:'grid', gap:12}}>
        {cart.items.map(i=> (
          <div key={i.productId._id} className="list-card">
            <img src={i.productId.images?.[0]||'https://via.placeholder.com/120'} style={{width:120, height:80, objectFit:'cover', borderRadius:8}} alt="" />
            <div style={{flex:1}}>
              <div style={{fontWeight:700}}>{i.productId.title}</div>
              <div className="small">Qty: {i.quantity} • Price: ₹ {i.priceAtAdd}</div>
            </div>
            <div style={{display:'flex', flexDirection:'column', gap:8}}>
              <button className="btn btn-ghost">Update</button>
              <button className="btn btn-remove">Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
