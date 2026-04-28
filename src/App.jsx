import React from 'react'
import About from './components/About'
import Introduction from './components/Introduction'
import Navbar from './components/Navbar'
import Skills from './components/Skills'
import Project from './components/Project'
import Resume from './components/Resume'
import Contact from './components/Contact'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className='App'>
      <Navbar/>
      <Introduction/>
      <About/>
      <Skills/>
      <Project/>
      <Resume/>
      <Contact/>
      
      <Footer/>
    </div>
  )
}

export default App