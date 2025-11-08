
import { Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Header from './components/Header'
import Footer from './components/Footer'
import Menu from './pages/Menu'
import { useState } from 'react'
import Login from './pages/Login'
import Cart from './pages/Cart'



function App() {
   const location = useLocation()

   const hideLayout = location.pathname === "/login" || location.pathname === "/reg"
  return (
    <>
    { !hideLayout && <Header /> }
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/menu' element={<Menu/>}/>
      <Route path='/cart' element={<Cart/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/reg' element={<Login reg/>}/>
     </Routes>
     { !hideLayout && <Footer /> }
    </>
  )
}

export default App
