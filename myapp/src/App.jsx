import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Login from './components/Login'
import Signup from './components/Signup'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import StateBasic from './components/StateBasic'
import Name from './components/Name'
import { Api } from './components/Api'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>WELCOME TO FABURIKAGE!!!</h1>
      <Navbar />
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='/s' element={<Signup />}/>
        <Route path='/state' element={<StateBasic/>}/>
        <Route path='/name' element={<Name/>}/>
        <Route path='/api' element={<Api/>}/>
      </Routes>
    </>
  )
}

export default App
