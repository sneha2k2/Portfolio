import React from 'react'
import pic from '../../assets/aboutimage.jpg'
import '../CSS/about.css'

function About() {
  return (
    <section className='about'>
      <div >
        <img src={pic} alt="" className='abt-img'/>
      </div>
      <div className="abt-content">
        <h1 className="abt-head">ABOUT <span className="abt-head1">ME</span></h1>
        <h3 className="head3">MERN Stack Developer</h3>
        <p className='abt-para'>
          Hello, I'm Sneha.N.T, a MERN stack developer with a passion for building innovative web applications. With a solid foundation in HTML, CSS, JavaScript, React.Js, MangoDB, Node.Js and Express.Js
          I specialize in creating dynamic and inteactive user experiences
          
        </p>
      </div>
    </section>
  )
}

export default About