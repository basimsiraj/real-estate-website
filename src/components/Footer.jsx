import React from 'react';
import { images } from '../assets/assets';

const Footer = () => {
  return (
    <footer className='bg-gray-900 text-gray-400 pb-3 px-6 pt-10 lg:px-32' id='footer'>
      <div className='grid lg:grid-cols-3 gap-12 md:grid-cols-2 sm:grid-cols-1'>
        <div> 
          <img src={images.logo_dark} alt="" />
          <p className='mt-4'>Explore our projects in high demand, where modern design seamlessly blends with functionality.</p>
        </div>
        <div>
          <h4 className='text-white mb-3 text-[17px] font-medium'>Company</h4>
          <ul className='flex flex-col gap-2'>
            <a href='#header' className='hover:text-white'>Home</a>
            <a href='#about' className='hover:text-white'>About us</a>
            <a href='#contact' className='hover:text-white'>Contact us</a>
            <a href='#' className='hover:text-white'>Privacy policy</a>
          </ul>
        </div>
        <div>
          <h4 className='text-white mb-3 text-[17px] font-medium'>Subscribe to our newsletter</h4>
          <p className='mb-3'>The latest news, articles and resources, sent to your inbox weekly.</p>
          <div className='w-full flex'>
            <input type="email" placeholder='Enter your email' className='w-full mr-3 bg-gray-800 text-gray-400 px-2 py-1 outline-none rounded' />
            <button className='bg-blue-500 text-white px-4 py-1 rounded'>Subscribe</button>
          </div>
        </div>
      </div>
      <hr className='border border-gray-700 mt-8 mb-3' />
      <p className='text-center text-gray-500 font-medium'>Copyright 2024 &#169;. All Right Reserved.</p>
    </footer>
  )
}

export default Footer;
