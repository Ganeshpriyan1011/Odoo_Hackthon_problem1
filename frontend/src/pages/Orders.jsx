import React, {useEffect, useState} from 'react';
import axios from 'axios';
export default function Orders(){
  const [orders,setOrders]=useState([]);
  useEffect(()=>{ const token=localStorage.getItem('token'); if(!token) return; axios.get((import.meta.env.VITE_API_URL||'/api') + '/orders', { headers:{ Authorization:'Bearer '+token }}).then(r=>setOrders(r.data.orders)); },[]);
  return (
    <div className="container">
      <h3>Previous Purchases</h3>
      <div style={{display:'grid', gap:12, marginTop:12}}>
        {orders.length===0 && <div className="small">No previous purchases</div>}
        {orders.map(o=> (
          <div key={o._id} className="card">
            <div className="card-body">
              <div style={{display:'flex', justifyContent:'space-between'}}>
                <div><strong>Order #{o._id}</strong></div>
                <div className="small">{new Date(o.createdAt).toLocaleString()}</div>
              </div>
              <div style={{marginTop:8}}>Total: ₹ {o.total}</div>
              <div className="small">Status: {o.status}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
