import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './Components/Navbar'
import AddEmp from './Components/AddEmp'
import ViewEmp from './Components/ViewEmp'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/' element ={<ViewEmp/>}/>
        <Route path='/a' element ={<AddEmp/>}/>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
