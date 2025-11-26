import React from 'react'
import Login from './Components/Login'
import Profile from './Components/Profile'
import './App.css'
import UserContextProvider from './Context/UserContextProvider'

function App() {


  return (
    <>
      <UserContextProvider>
        <h1>Mini Context</h1>
        <p>Use context to pass data through the component tree without having to pass props down manually at every level.</p>
        <Login />
        <Profile />
        
      </UserContextProvider>
    </>
  )
}

export default App
