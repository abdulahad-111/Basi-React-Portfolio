import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import { Home } from './Components/Home/Home'
import About from './Components/About/About'
import { FaArrowCircleUp } from "react-icons/fa";
import Footer from './Components/Footer/Footer';


const App = () => {
  return (
    <>
      <div className='bg-[#171d32] h-auto w-full overflow-hidden'>
        <Navbar />
        <Home />  
        <About />
        <Footer />
      <a href="#Navbar" className='fixed right-5 bottom-5 text-white md:text-4xl text-3xl'><FaArrowCircleUp /></a>
      </div>
    </>
  )
}

export default App