import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Nav from './COMPONENTS/Nav'
import Landingpage from './PAGES/Landingpage'
import Login from './PAGES/Login'
import Register from './PAGES/Register'
import User from './PAGES/User'
import Updateuser from "./PAGES/Updateuser"
import Viewuser from "./PAGES/Viewuser"
const App = () => {
  return (
    <>
      <Routes>
        <Route path='Nav' element={<Nav/>} />
        <Route path='/' element={<Landingpage/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/Register' element={<Register/>} />
        <Route path='/User' element={<User/>} />
        <Route path='/users/:id' element={<Viewuser/>} />
        <Route path='/users/edit/:id' element={<Updateuser/>} />
      </Routes>
    </>
  )
}

export default App
