import React from 'react'
import Login from './pages/Login'
import Navbar from './components/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className='mx-4 sm:mx-[5%] '>
     <Navbar/>
     <div className='pt-20 '>
      <Outlet/>
     </div>
     <Footer/>
    </div>
  )
}

export default App