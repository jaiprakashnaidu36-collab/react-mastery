import { useState } from 'react'
import './App.css'
import UsercontextProvider from './Context/UserContext'
import Login from './Components/Login'
import Profile from './Components/Profile'
function App() {

  return (
    <UsercontextProvider>
      <Login />
      <Profile />
    </UsercontextProvider>
  )
}

export default App
