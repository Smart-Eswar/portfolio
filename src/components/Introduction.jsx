import React from 'react'
import { Link } from 'react-scroll';
import bagimg from '../assets/bagimg.png'
import hero from '../assets/hero.jpg'
const Introduction = () => {
  return (
    <section id='intro'>
      <div className='introContent'>
        <span className='hello'>Hello</span>
        <span className='introText'>I'm<span className='introName'> Eswar</span> <br/>Full Stack Developer (<span className='introName'>java</span>)</span>
        <p className='introPara'>Highly skilled Full Stack Developer delivering high-performance web<br/>applications with efficiency, scalability, and security.</p>
        <Link><button className='btn'>
          <img src={bagimg} alt='Hire Me' className='btnImg'/>Hire Me</button></Link>
      </div>
      <img src={hero} alt='bg' className='bg'/>

    </section>  
  )
}

export default Introduction