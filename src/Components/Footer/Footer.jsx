import React from 'react'
import { SiGmail } from "react-icons/si";
import { RiWhatsappFill } from "react-icons/ri";
import { BiPhoneCall } from "react-icons/bi";
import { FaLinkedin } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa6";

const Footer = () => {
  return (
    <div id='Footer' className='mb-5 md:gap-0 gap-7 w-full flex md:flex-row flex-col md:justify-center md:flex-nowrap flex-wrap text-white md:mt-20 mt-15 md:pe-20 md:ps-20'>
      <div className='md:w-[42%] w-full  flex flex-col items-center'>
        <h1 className='md:text-3xl text-2xl font-bold leading-10'>Email At</h1>

        <span className='flex items-center gap-3 '><SiGmail className='text-1xl' /> abdulahaddev111@gmail.com</span>
        <span className='flex items-center gap-3 '><SiGmail className='text-1xl' /> ahad7865341@gmail.com</span>


      </div>
      <div className='md:w-[42%] w-full  flex flex-col items-center'>
        <h1 className='md:text-3xl text-2xl font-bold leading-15'>Let's Talk</h1>

        <span className='flex items-center gap-3 '><RiWhatsappFill className='text-1xl ' /> +92 3159755326</span>
        <span className='flex items-center gap-3 '><BiPhoneCall className='text-1xl ' /> +92 3240780655</span>
      </div>
      <div className='md:w-[42%] pb-3 md:pb-0 w-full flex flex-col items-center'>
        <h1 className='md:text-3xl text-2xl font-bold leading-15'>Socials</h1>

        <div className='flex gap-3 '>
          <span className='flex md:items-center gap-3'><a target="_blank" href="https://www.linkedin.com/in/hafiz-abdul-ahad1?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"><FaLinkedin className='text-2xl ' /></a> </span>
          <span className='flex items-center gap-3 '><a target="_blank" href="https://www.facebook.com/share/1G4AJQHLWt/"><FaFacebook className='text-2xl ' /></a> </span>
        </div>
      </div>

    </div>
  )
}

export default Footer