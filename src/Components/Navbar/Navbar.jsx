import React, { useState } from 'react'
import { FaAlignRight } from "react-icons/fa";
import { FaTimes } from "react-icons/fa";

const Navbar = () => {

    const [menu, setMenu] = useState(false);

    const openMan = () => {
        setMenu(!menu)
    }
  return (
    <nav id='Navbar' className='flex flex-wrap justify-between md:items-center text-white px-10 pt-6 md:px-20'>
        <span className='text-2xl font-bold tracking-wide'>Portfolio</span>

        

        <div onClick={openMan}>
            {menu ? (<FaTimes className='md:hidden font-light transition-all duration-300' size={25} />) : (<FaAlignRight className="md:hidden transition-all duration-300" size={25}/>)}
        </div>
        <ul className={`${menu ? 'block': 'hidden'} w-full md:w-auto py-4 mt-5 font-semibold md:mt-5 bg-black  px-3 rounded-xl bg-opacity-30 md:border-none md:bg-transparent md:static md:mx-0 md:flex gap-6`}>
            <a href='#About'>
                <li className='text-md transition-all duration-300 pt-1 md:p-0'>About</li>
            </a>
            <button className='bg-[#465697] text-white rounded-3xl md:py-1 hover:opacity-85 md:-mt-1 mt-2 duration-300 px-3 md:px-4 font-semibold hover:scale-105 text-sm md:text-lg md:mx-0 mx-auto cursor-pointer'>
                <a href="#Footer">Contact</a>
            </button>
        </ul>
        
    </nav>
  )
}

export default Navbar