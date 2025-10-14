import React from 'react'
import Hero from './Pages/Hero'
import Login from './Pages/Login'
import Signup from './Pages/SignUp'
import {Routes, Route } from 'react-router-dom'

function App() {
  return (
    <Routes>
      <Route path = '/' element = {<Hero/>}/>
      <Route path = '/login' element = {<Login/>}/>
      <Route path = '/signup' element = {<Signup/>}/>
    </Routes>
  )
}

export default App
