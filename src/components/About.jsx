import React from 'react'
import mygm from '../assets/mygm.jpeg'
const About = () => {
  return (
  <section id='about'>
    <div className='aboutContent'>
    <img src={mygm} alt='aboutimage' className='aboutImg'/>
        <h1 className='aboutHead'>ABOUT</h1>
        <p className='aboutPara'> Dynamic and detail-oriented Full Stack Developer with hands on knowledge<br/> in designing, developing, and deploying robust web applications.<br/><br/>
         Proficient in both front-end and back-end technologies,<br/> including HTML, CSS, JavaScript, React.js, Java, spring frameworks and SQL databases.<br/><br/> Adept at problem-solving and working collaboratively in Agile environments<br/> to deliver high-quality, scalable software solutions.<br/>
         Passionate about continuous learning and staying updated with the latest industry trends and technologies.</p>
    </div>

    </section>
    
  )
}

export default About