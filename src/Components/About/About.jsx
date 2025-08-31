import React from 'react'
import About1 from '../../assets/about1.jpg'
import { IoArrowForwardCircle } from "react-icons/io5";

const About = () => {
    return (
        <div id='About' className='md:mt-20 mt-15 text-white md:flex overflow-hidden items-center md:flex-wrap  md:justify-center bg-black shadow-xl mx-0 md:mx-20 bg-opacity-30 rounded-lg p-12'>
            <div>
                <h2 data-aos="fade-down" className='text-2xl md:text-4xl mb-3 font-bold'>About</h2>
                <div className='md:flex gap-10 flex-wrap flex-col md:flex-row items-center justify-center'>
                    <img data-aos="fade-up" className=' mt-2 md:h-80' src={About1} alt="" />

                    <ul>
                        <div data-aos="fade-down" className='gap-3 py-4 flex'>
                            <IoArrowForwardCircle size={30} className='mt-1' />

                            <span className='w-96'>
                                <h1 className='text-xl md:text-2xl font-samibold leading-normal'>Front-end Developer</h1>

                                <p className='text-sm md:text-md leading-tight'>
                                   I have 1 year of experience in HTML5, CSS3, Bootstrap, and Tailwind CSS, with a strong focus on responsive design. Seeking an internship to apply and enhance my frontend skills in a professional environment.
                                </p>
                            </span>

                        </div>

                        <div data-aos="fade-down" className='gap-3 py-4 flex'>
                            <IoArrowForwardCircle size={30} className='mt-1' />

                            <span className='w-96'>
                                <h1 className='text-xl md:text-2xl font-samibold leading-normal'>JavaScript Developer</h1>

                                <p className='text-sm md:text-md leading-tight'>
                                    I have intermediate-level skills in JavaScript, with a solid understanding of advanced concepts like fetch API, Promises, and async/await. I'm eager to join an internship to apply these skills in real-world web development.
                                </p>
                            </span>

                        </div>

                        <div data-aos="fade-down" className='gap-3 py-4 flex'>
                            <IoArrowForwardCircle size={30} className='mt-1' />

                            <span className='w-96'>
                                <h1 className='text-xl md:text-2xl font-samibold leading-normal'>React.js Developer</h1>

                                <p className='text-sm md:text-md leading-tight'>
                                   I understand React concepts well and can work at an intermediate level. Looking for an internship to gain practical experience and grow professionally.
                                </p>
                            </span>

                        </div>

                    </ul>
                </div>
            </div>
        </div>
    )
}

export default About