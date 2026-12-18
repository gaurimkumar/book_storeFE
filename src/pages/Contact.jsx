import React from 'react'
import Header from '../components/Header'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope, faLocationDot, faPaperPlane, faPhone } from '@fortawesome/free-solid-svg-icons'
import Footer from '../components/Footer'

const Contact = () => {
  return (
    <> 
    <Header/>
    
     <div className='text-center mt-5'>
       <h1 className='text-3xl font-extralight mb-3'>Contacts</h1>
      <p className='text-lg mx-50 mb-10'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio inventore placeat nemo voluptatem iure, iste asperiores quia amet sint, similique corrupti praesentium delectus nesciunt odit laudantium. Beatae repudiandae amet odit! Lorem ipsum dolor sit amet, consectetur adipisicing elit. Soluta, doloremque ullam itaque atque totam quasi molestias cumque ducimus fuga voluptate suscipit vel distinctio omnis voluptates obcaecati quidem quas iure? Facere?</p>
     </div>

    <div className='flex justify-evenly'>
      <h1 ><FontAwesomeIcon icon={faLocationDot} />
         123 Main Street, Apt 4B,<br />
          Anytown, CA 91234
      </h1>

      <h1><FontAwesomeIcon icon={faPhone} />+91 9874561230</h1>

      <h1><FontAwesomeIcon icon={faEnvelope} />Bookstore@gmail.com</h1>
    </div>

    <div className='flex justify-evenly mt-10 mx-40 mb-5'>
      <div className='bg-gray-200 p-5 w-120 h-100'>
        <h1 className='text-center mb-5 text-xl' >Send me Message</h1>
        <div className='flex flex-col gap-5 w-100 ms-5 '>
          <input className='bg-white p-2 rounded-lg' type="text" placeholder='Name' />
         <input className='bg-white p-2 rounded-lg' type="text" placeholder='Email Id' />
         <textarea className='bg-white h-30 rounded-lg' name="" id="" placeholder='  Message' ></textarea>
        </div>
         <button className='bg-black w-100 text-white p-2 mt-5 ms-5'>Send <FontAwesomeIcon icon={faPaperPlane} /></button>
      </div>
      <div>
        <iframe className='w-120 h-100' src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62865.55832720463!2d76.30948095113634!3d10.008813464705792!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080c8e94a07a07%3A0x49921cdfae82660!2sKakkanad%2C%20Keralam!5e0!3m2!1sen!2sin!4v1794805571498!5m2!1sen!2sin" width="600" height="450" ></iframe>
      </div>
    </div>
    <Footer/>
    </>
  )
}

export default Contact