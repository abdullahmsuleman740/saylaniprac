import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/login'
import Signup from './pages/signup'
import Home from './pages/Home'
import ProtectedRoute from './components/ProtectedRoute'



const App = () => {
  return (
    <BrowserRouter>
    
    <Routes>
<Route path='/' element={<ProtectedRoute><Home/></ProtectedRoute>}/>


<Route path='/login' element={<Login />}/>
<Route path='/signup' element={<Signup />}/>

      
    </Routes>
    
    
    </BrowserRouter>
  )
}

export default App