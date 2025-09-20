import React from 'react'
import '../CSS/home.css'
import bg from '../../assets/img.jpg'
import { Link } from 'react-router-dom'

function Home() {
  return (
  <section className='intro'>
    <div className='intro-content'>
      <h4 className='hello'>Hello,</h4>
      <h1 className="intro-text">I'm <span className="intro-name">Sneha</span><br />Mern Stack Developer</h1>
      <p className="intro-para">Iam  a skilled frontend developer with experience in creating visually appealing web pages.</p>
      <Link><button className="btn">Download CV</button></Link>
    </div>
    <img src={bg} alt="" className="bg" />
  </section>
  )
}

export default Home