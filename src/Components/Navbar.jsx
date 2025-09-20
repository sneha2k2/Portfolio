import React from 'react'
import { Link } from 'react-router-dom'
import './CSS/navbar.css'
import bg from '../assets/S.png'

function Navbar({links}) {
  return (
    <nav className='nav-bar'>
      <div className="logo">
        {/* <img className='logo-img' src={bg} alt="" /> */}
        <h1>S&T</h1>
      </div>
         {links.map((link,id)=>{
            return <Link key={id} to={`${link.toLowerCase()=== "home"? "/" : link.toLowerCase() }`}>{link}</Link>
         })}
        
    </nav>
  )
}

export default Navbar