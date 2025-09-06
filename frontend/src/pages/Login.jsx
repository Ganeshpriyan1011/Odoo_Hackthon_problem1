import React, {useState} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
export default function Login(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const nav = useNavigate();
  const submit = async ()=>{
    try{
      const res = await axios.post((import.meta.env.VITE_API_URL||'/api') + '/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      nav('/');
    }catch(e){ alert('Login failed: ' + (e?.response?.data?.message || e.message)); }
  }
  return (
    <div className="container">
      <div className="form" style={{maxWidth:520, margin:'0 auto'}}>
        <h3>Login / Sign Up</h3>
        <label>Email</label>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" />
        <label>Password</label>
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" />
        <div style={{display:'flex', gap:8, marginTop:12}}>
          <button className="btn btn-primary" onClick={submit}>Login</button>
          <button className="btn btn-ghost" onClick={()=>nav('/signup')}>Sign Up</button>
        </div>
      </div>
    </div>
  )
}
