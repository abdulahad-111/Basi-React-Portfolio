import React, { useEffect } from 'react'
import ahad from '../../assets/ahad.png'
import line from '../../assets/line.png'
import AOS from 'aos';
import 'aos/dist/aos.css';



export const Home = () => {

    useEffect(() => {
      
        AOS.init({
        duration: 1000, 
        once: false,   
    });
      
    }, [])
    

    return (
        <div className='px-10 text-white md:mt-20 mt-15 md:px-20 w-full flex md:flex-nowrap flex-wrap justify-between items-center md:gap-10 gap-5'>
            <div data-aos="fade-right" className=' md:w-[55%] w-full mt-5 flex flex-col md:items-start items-center'>
                <h1  className=' md:text-start text-center text-3xl md:text-5xl font-bold'>Hello I'm Abdul Ahad</h1>
                <p className='md:text-lg md:text-start text-center text-3  mt-3 tracking-wide md:leading-xl'>
                    I'm a motivated frontend development beginner with hands-on practice in HTML, CSS, JavaScript, and React JS. I have understanding of component-based development and responsive UI design. Currently looking for internship opportunities to gain real-world experience and grow as a React and frontend developer.
                </p>
                <button className='bg-[#465697] text-white rounded-3xl py-2 hover:opacity-85 duration-300 mt-3 px-4 md:px-4 font-semibold hover:scale-105 text-sm md:text-lg md:mx-0 mx-auto cursor-pointer'><a href="#Footer">Contact</a></button>
            </div>
            <div data-aos="fade-left" className=' flex justify-center md:w-[45%] w-full'>
                <div className='flex flex-col justify-center sm:w-[80%] w-full'>
                    <img src={ahad} className='md:h-[500px] sm:h-[300px]' alt="" />
                    <img src={line} className='drop-shadow-lg drop-shadow-black/50 rounded-lg -mt-7  md:w-80 md:ms-13 h-10' alt="" />
                </div>
            </div>

        </div>
    )
}
