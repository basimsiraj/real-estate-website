import React, { useEffect, useState } from 'react';
import { images } from '../assets/assets';

const Navbar = () => {

  const [showMobileMenu, setShowMobileMenu] = useState(false);

  useEffect(() => {
    if(showMobileMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    }
  }, [showMobileMenu]);

  return (
    <nav className='absolute top-0 left-0 w-full z-10'>
      <div className='flex justify-between items-center container mx-auto px-6 py-4 md:px-10 lg:px-24 bg-transparent'>
        <img src={images.logo} alt="" />
        <ul className='hidden md:flex gap-8 text-white'>
          <a href='#header' className='cursor-pointer hover:text-gray-400'>Home</a>
          <a href='#about' className='cursor-pointer hover:text-gray-400'>About</a>
          <a href='#projects' className='cursor-pointer hover:text-gray-400'>Projects</a>
          <a href='#testimonials' className='cursor-pointer hover:text-gray-400'>Testimonials</a>
        </ul>
        <button className='hidden md:block bg-white py-2 px-8 rounded-full'>Sign up</button>
        <img onClick={() => setShowMobileMenu(true)} src={images.menu_icon} alt="" className='md:hidden w-7 cursor-pointer' />
      </div>
      <div className={`md:hidden ${showMobileMenu ? "fixed w-full" : "w-0 h-0"} fixed top-0 bottom-0 right-0 w-full bg-white overflow-hidden transition-all`}>
        <div className='flex justify-end p-6 cursor-pointer'>
          <img onClick={() => setShowMobileMenu(false)} src={images.cross_icon} alt="" className='w-6' />
        </div>
        <ul className='flex flex-col items-center gap-2 text-lg font-medium mt-5 px-6'>
          <a onClick={() => setShowMobileMenu(false)}  href="#header" className='px-4 py-2 rouned-full inline-block'>Home</a>
          <a onClick={() => setShowMobileMenu(false)} href="#about" className='px-4 py-2 rounded-full inline-block'>About</a>
          <a onClick={() => setShowMobileMenu(false)} href="#projects" className='px-4 py-2 rounded-full inline-block'>Projects</a>
          <a onClick={() => setShowMobileMenu(false)} href="#testimonials" className='px-4 py-2 rounded-full inline-block'>Testimonials</a>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar;
