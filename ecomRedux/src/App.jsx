import React from 'react'
import './App.css'
import Home from './pages/Home'
import About from './pages/About'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import PNF from './pages/PNF'
import ViewDetails from './pages/ViewDetails'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import Layout from './pages/Layout'
import Navbar from './components/Navbar'
import CartPage from './pages/CartPage'
import { ToastContainer } from 'react-toastify'
import PublicRoute from './components/PublicRoute'
import ProtectedRoute from './components/ProtectedRoute'


const App = () => {

  // let loginValue = false ;
  
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>

        <Route path="/" element={<PublicRoute>
             <Home/>
        </PublicRoute>  } />
        <Route path="/about" element={<PublicRoute>  
            <About/>
        </PublicRoute> }/>
        <Route path="/login" element={<ProtectedRoute>
          <LoginPage/>
        </ProtectedRoute> }/>
        <Route path="/signup" element={<ProtectedRoute>
            <SignupPage/>
        </ProtectedRoute> }/>
        <Route path="/cart" element={<PublicRoute>
              <CartPage/>
        </PublicRoute> }/>
        <Route path="/view" element={<PublicRoute>
          <ViewDetails/>
        </PublicRoute>}/>
        <Route path="*" element={<PNF/>}/>

      </Routes>
      <ToastContainer/>
    </BrowserRouter>
  )
}

export default App