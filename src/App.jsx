import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Register from './pages/Register'
import Login from './pages/Login'
import Header from './components/Header'
import { useState } from 'react'
import { useEffect } from 'react'
import AdminDashboard from './pages/AdminDashboard'
import CreateNews from './pages/CreateNews'

const App = () => {

  const[user,setUser] =useState(null)

   let userdata = JSON.parse(localStorage.getItem("user")) || null;


   useEffect(()=>{
    
   if(userdata){
    setUser(userdata)
   }

   },[])





  return (
    <div>
      <Header user={user} setUser={setUser}/>
      <Routes>
        <Route path='/' element={<Home user={user}/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/login' element={<Login setUser={setUser}/>}/>
        <Route path='/create-news' element={<CreateNews/>}/>
       {user && user.role=="admin"  &&  <Route path='/admin-dashboard' element={<AdminDashboard/>}/>}
        
      </Routes>
      
    </div>
  )
}

export default App
