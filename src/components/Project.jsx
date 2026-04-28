import React from 'react'
import onlineShop from '../assets/online shop.jpg'

const Project = () => {
  return (
    <section id='project'>

        <div className='projectContent'>

            <h1 className='projectHead'>PROJECTS</h1>
            <p className='projectPara'>Here are some of my recent projects. I have built these with React.js. Check them out.</p>
            <div className='prEx'>
                <h3>E-Commerce Website (Online Shopping)</h3><br />
                <p> Built a Single-Page E-Commerce Website using React.js to simulate a real shopping experience.<br />
                The project features dynamic product listings, a fully functional shopping cart system, and seamless routing - all implemented using React.</p>
                 <p>Source code is available on GitHub: <a href="https://github.com/Smart-Eswar/E-Commerce-website.git" target="_blank" rel="noopener noreferrer">View Project</a></p>
            </div>
            
            <img src={onlineShop} alt="Online Shop" className='prImg' />
        </div>
    </section>
  )
}

export default Project