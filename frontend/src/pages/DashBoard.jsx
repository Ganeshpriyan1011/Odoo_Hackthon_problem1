import React, {useEffect, useState} from 'react';
import axios from 'axios';
export default function Dashboard(){
  const [user,setUser]=useState(null);
  useEffect(()=>{ const token = localStorage.getItem('token'); if(!token) return; axios.get((import.meta.env.VITE_API_URL||'/api')+'/auth/me', { headers:{ Authorization:'Bearer '+token } }).then(r=>setUser(r.data.user)).catch(()=>{}); },[]);
  if(!user) return <div className="container">Please login to see profile</div>;
  return (
    <div className="container">
      <h3>Dashboard</h3>
      <div style={{display:'flex', gap:20, alignItems:'flex-start', flexWrap:'wrap'}}>
        <div style={{width:140}}>
          <img src={user.avatarUrl || 'https://via.placeholder.com/120'} alt="avatar" style={{width:120, height:120, borderRadius:12}} />
        </div>
        <div style={{flex:1}}>
          <div><strong>Name:</strong> {user.name}</div>
          <div><strong>Email:</strong> {user.email}</div>
          <div><strong>Phone:</strong> {user.phone || '-'}</div>
          <div><strong>Address:</strong> {user.address || '-'}</div>
        </div>
      </div>
    </div>
  )
}
