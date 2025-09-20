import React from 'react'
import '../CSS/contact.css'

function Contact() {
  return (
    
      <div>
        <div className='contact-page'>
      <label htmlFor="Contact me" className='contact-head'>Contact Me</label>
      <div className='contact-ip'>
      <input type="text" placeholder='Your Name' className='same' />
      <input type="text" placeholder='Your Email' className='same'/>
      <input type="text" placeholder='Your Message' className='diff' />
      <button className='contact-btn'>Submit</button>
      </div>
      </div>
    </div>
  )
}

export default Contact