import React from 'react'
import resume from '../assets/resume.jpg'
import eswar from './Resume_normal.pdf'
 const Resume = () => {
  return (
    <section id='resume'>

        <div className='resumeContent'>
          <img src={resume} alt='resumeimage' className='resumeImg'/>
          <h1 className='resumeHead'>RESUME</h1>
          <p className='resumePara'>You can view my resume <a className='btn' href={eswar} download>Download</a></p>
        </div>
  
    </section>
  )
}

export default Resume