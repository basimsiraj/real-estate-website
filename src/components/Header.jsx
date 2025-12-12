import React from 'react';
import Navbar from './Navbar';
import { motion } from "motion/react";

const Header = () => {
  return (
    <div className='w-full min-h-screen bg-cover bg-center overflow-hidden flex items-center' 
      style={{backgroundImage: "url('/header_img.png')"}} id='header'>
      <Navbar />
      <motion.div 
      initial={{opacity: 0, y: 100}} transition={{duration: 1.5}} 
      whileInView={{opacity: 1, y: 0}} viewport={{once: true}}
      className='container mx-auto text-center text-white px-6 py-2 md:px-10 lg:px-24'>
        <h2 className='text-5xl lg:text-[82px] sm:text-6xl font-semibold max-w-[768px] inline-block pt-20'>Explore homes that fit your dreams</h2>
        <div className='space-x-4 mt-16'>
          <a href="#projects" className='border border-white px-10 py-3 rounded'>Projects</a>
          <a href="#contact" className='bg-blue-500 px-8 py-3 rounded'>Contact Us</a>
        </div>
      </motion.div>
    </div>
  )
}

export default Header;
