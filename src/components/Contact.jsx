import React, { useRef } from 'react'

const Contact = () => {

    let form =useRef();
  return (
  
  <section id='contact'>

        <div className='contactContent'>

            <h1 className='contactPage'>CONTACT</h1>
            <span className='contactDisc'>Please fill out the form below to discuss any work opportunities.</span>
            <p className='contactEmail'><span>Email : </span>eswar6385249@gmail.com</p>
            <p className='contactPhone'><span>Phone : </span> +91 6385249192</p>

            <form className='contactForm' ref={form} onSubmit={(e)=>{ e.preventDefault();
            }}>
                <input type='text' className='name' placeholder='Your Name' name='Your_name'/>
                <input type='text' className='email' placeholder='Your Email' name='user_email'/>
                <textarea className='msg' rows='5' placeholder='Your Message' name='user_meassage'></textarea>
                <button type='submit' value='send' className='submitBtn'>Submit</button>
                {/* <div className='links'>
                    <img  src={github} alt='github' className='link'/>
                    <img src={linkedin} alt='linkedin' className='link'/>
                    <img src={email} alt='email' className='link'/>
                </div> */}
            </form>
            
        </div>

        
    </section>
  )
}

export default Contact