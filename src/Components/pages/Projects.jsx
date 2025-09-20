import React from 'react'
import movie from'../../assets/movie.png'
import weather from '../../assets/weather.png'
import todo from '../../assets/todo.png'
import emi from '../../assets/emi.png'
import validn from '../../assets/validn.png'
import crud from '../../assets/ecommerce.png'
import '../CSS/project.css'

function Projects() {
  return (
    <section className="project">
      <h1 className="pro-head">
        MY PROJECTS
      </h1>
    <div className='content'>
      <div className="pro">
        <img src={validn} alt=""/>
        
      </div>
      <div className="pro">
        <img src={crud} alt=""/>
      </div>
      <div className="pro">
        <img src={todo} alt=""/>
      </div>
      <div className="pro">
        <img src={emi} alt=""/>
      </div>
      
      <div className="pro">
        <img src={weather} alt=""/>
      </div>
      <div className="pro">
        <img src={movie} alt=""/>
      </div>
    </div>
    </section>
  )
}

export default Projects