import React, {useState} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
export default function AddProduct(){
  const [title,setTitle]=useState(''); const [category,setCategory]=useState('General'); const [desc,setDesc]=useState(''); const [price,setPrice]=useState('');
  const [file,setFile]=useState(null);
  const nav = useNavigate();
  const submit = async ()=>{
    try{
      const token = localStorage.getItem('token');
      if(!token) return alert('Please login first');
      const fd = new FormData();
      fd.append('title', title); fd.append('category', category); fd.append('description', desc); fd.append('price', price);
      if(file) fd.append('images', file);
      await axios.post((import.meta.env.VITE_API_URL||'/api') + '/products', fd, { headers: { 'Authorization':'Bearer '+token, 'Content-Type':'multipart/form-data' } });
      alert('Product created');
      nav('/my-listings');
    }catch(e){ console.error(e); alert('Failed to create: ' + (e?.response?.data?.message || e.message)); }
  }
  return (
    <div className="container">
      <div className="form" style={{maxWidth:1000, margin:'0 auto'}}>
        <div style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
          <h3>Add New Product</h3>
          <button onClick={()=>history.back()} className="btn btn-ghost">Back</button>
        </div>
        <div style={{display:'grid', gridTemplateColumns:'1fr 320px', gap:16, marginTop:12}}>
          <div>
            <label>Product Title</label>
            <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Reusable bottle, vintage bag..." />
            <label>Category</label>
            <select value={category} onChange={e=>setCategory(e.target.value)}>
              <option>General</option><option>Clothing</option><option>Electronics</option>
            </select>
            <label>Description</label>
            <textarea rows={6} value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Tell buyers about condition, size, and materials..." />
            <label>Price (₹)</label>
            <input type="number" value={price} onChange={e=>setPrice(e.target.value)} />
            <div style={{marginTop:12}}><button className="btn btn-primary" onClick={submit}>Submit Listing</button></div>
          </div>
          <div>
            <label>Images</label>
            <div style={{border:'1px dashed rgba(255,255,255,0.04)', borderRadius:10, padding:12, minHeight:180, display:'flex', alignItems:'center', justifyContent:'center'}}>
              <input type="file" onChange={e=>setFile(e.target.files[0])} />
            </div>
            <div className="small" style={{marginTop:8}}>Tip: Use clear photos with neutral backgrounds.</div>
          </div>
        </div>
      </div>
    </div>
  )
}
