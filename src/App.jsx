
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import './App.css'
import About from './Components/pages/About'
import Contact from './Components/pages/Contact'
import Home from './Components/pages/Home'
import Projects from './Components/pages/Projects'
import Skills from './Components/pages/Skills'
import Navbar from './Components/Navbar'

function App() {
  

  return (
    <>
      <BrowserRouter>
        <Navbar links={["Home", "About", "Skills", "Projects", "Contact"]}/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/skills' element={<Skills/>}/>
          <Route path='/projects' element={<Projects/>}/>
          <Route path='/contact' element={<Contact/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
