import React from 'react'
import { CiLinkedin } from "react-icons/ci";
const Footer = () => {
  return (
    <div>
         <footer className='foot'>
        <h2 id='5'>Contact</h2>
        <p>+91-7873954675</p>
        <div className='full-fot'>
          <div className='icon-fot'> <CiLinkedin />
            <a className='fot' href='https://www.linkedin.com/in/sarat-swain-642a54348'>Sarat Swain</a></div>
          <div className='icon-fot'>  <i class="fa fa-instagram" aria-hidden="true"></i>
            <a className='fot' href='https://www.instagram.com/prince_sarat18?igsh=MTQzaW1uY2FmY3JyMw=='>prince_sarat18</a>
            <div className='icon-fot'>
              <i className="fa-solid fa-envelope"></i>
              <a className='fot' href='https://mail.google.com/mail/u/0/#inbox'>saratswain119@gmail.com</a></div>
          </div>
        </div>

      </footer>
    </div>
  )
}

export default Footer
