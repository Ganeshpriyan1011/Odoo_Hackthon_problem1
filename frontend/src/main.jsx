import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './styles.css'
import Login from './pages/Login'
import Feed from './pages/Feed'
import AddProduct from './pages/AddProduct'
import MyListings from './pages/MyListings'
import ProductDetail from './pages/ProductDetail'
import Dashboard from './pages/Dashboard'
import CartPage from './pages/Cart'
import Orders from './pages/Orders'
import Header from './components/Header'

function App(){
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/' element={<Feed />} />
        <Route path='/login' element={<Login />} />
        <Route path='/add' element={<AddProduct />} />
        <Route path='/my-listings' element={<MyListings />} />
        <Route path='/product/:id' element={<ProductDetail />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/cart' element={<CartPage />} />
        <Route path='/orders' element={<Orders />} />
      </Routes>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(<App />)
