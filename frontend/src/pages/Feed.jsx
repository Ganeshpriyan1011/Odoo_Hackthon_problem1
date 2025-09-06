import React, {useEffect, useState} from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import { useNavigate } from 'react-router-dom';
export default function Feed(){
  const [products,setProducts]=useState([]);
  const [q,setQ]=useState('');
  const [category,setCategory]=useState('');
  const nav = useNavigate();
  useEffect(()=>{ load(); },[]);
  async function load(){ const res = await axios.get((import.meta.env.VITE_API_URL||'/api') + '/products'); setProducts(res.data.products); }
  async function doSearch(){ const params = []; if(q) params.push('q='+encodeURIComponent(q)); if(category) params.push('category='+encodeURIComponent(category)); const url = (import.meta.env.VITE_API_URL||'/api')+'/products' + (params.length?('?'+params.join('&')):''); const res = await axios.get(url); setProducts(res.data.products); }
  return (
    <div className="container">
      <div className="search-row">
        <input placeholder="Search products, e.g., reusable bag" value={q} onChange={e=>setQ(e.target.value)} />
        <select value={category} onChange={e=>setCategory(e.target.value)}>
          <option value="">All categories</option>
          <option value="General">General</option>
          <option value="Clothing">Clothing</option>
          <option value="Electronics">Electronics</option>
        </select>
        <button className="btn btn-primary" onClick={doSearch}>Search</button>
        <div style={{marginLeft:'auto'}}><button onClick={()=>nav('/add')} className="btn btn-ghost">Quick add</button></div>
      </div>

      <div className="product-grid">
        {products.map(p=> <ProductCard key={p._id} p={p} />)}
      </div>

      <div style={{height:90}}></div>
      <div className="floating-add" onClick={()=> nav('/add')}>+</div>
    </div>
  )
}
