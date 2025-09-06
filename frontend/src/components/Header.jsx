import React from 'react';
import { Link } from 'react-router-dom';
export default function Header(){
  return (
    <header className="app-header">
      <div className="container header-inner">
        <div style={{display:'flex', alignItems:'center', gap:12}}>
          <div className="brand">
            <div className="logo">EF</div>
            <div>
              <div style={{fontSize:16}}>EcoFinds</div>
              <div style={{fontSize:12, color:'var(--muted)'}}>Sustainable marketplace</div>
            </div>
          </div>
          <nav style={{marginLeft:14}}>
            <Link to="/">Feed</Link>
            <Link to="/my-listings">My Listings</Link>
            <Link to="/cart">Cart</Link>
            <Link to="/orders">Orders</Link>
          </nav>
        </div>
        <div style={{display:'flex', alignItems:'center', gap:12}}>
          <Link to="/add" className="btn btn-add">+ Add</Link>
          <Link to="/dashboard" className="btn btn-ghost">Dashboard</Link>
        </div>
      </div>
    </header>
  )
}
