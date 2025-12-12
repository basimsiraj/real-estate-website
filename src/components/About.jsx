import React from 'react';
import { images } from '../assets/assets';

const About = () => {
  return (
    <section className='flex flex-col items-center justify-center py-14 px-6 lg:px-32' id='about'>
      <h2 className='text-3xl font-bold mb-3'>About Our Brand</h2>
      <p className='text-gray-500 text-center mb-12'>Passionate about properties, dedicated to your vision</p>
      <div className='flex flex-col md:flex-row md:items-center gap-10 md:gap-20'>
        <div className='w-full sm:w-1/2 max-w-lg'>
          <img src={images.brand_img} alt="" />
        </div>
        <div>
          <div className='grid grid-cols-2 gap-10 text-center mt-10'>
            <div>
              <p className='text-4xl font-medium'>10+</p>
              <p className='text-gray-500'>Years of Excellence</p>
            </div>
            <div>
              <p className='text-4xl font-medium'>12+</p>
              <p className='text-gray-500'>Projects Completed</p>
            </div>
            <div>
              <p className='text-4xl font-medium'>20+</p>
              <p className='text-gray-500'>Min. Sq. Ft. Delivered</p>
            </div>
            <div>
              <p className='text-4xl font-medium'>25+</p>
              <p className='text-gray-500'>Ongoing Projects</p>
            </div>
          </div>
          <p className='text-gray-500 my-10 max-w-[475px]'>Explore our projects in high demand, where modern design seamlessly blends with functionality. From luxurious residential developments to cutting-edge commercial spaces, our in-demand projects redefine urban living and investment opportunities</p>
          <button className='bg-blue-500 text-white px-8 py-2 rounded'>Learn More</button>
        </div>
      </div>
    </section>
  )
}

export default About;
