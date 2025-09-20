import React from 'react'

import '../CSS/skills.css'
import { skills } from './Data/skills'

function Skills() {
  return (
    <section className='skill'>
    <h1 className='skill-head'>Skills</h1>

    <div className='total'>
      {skills.map(({title,img})=>{
        return(
        <div className='main-div'>
       <img src={img}/>
       <h3 className='skill-heading'>{title}</h3>
        </div>
     ) })}
    
    </div>
    </section>
  )
}

export default Skills