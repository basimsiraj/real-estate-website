import React from 'react';
import { images, testimonialsData } from '../assets/assets';

const Testimonials = () => {
  return (
    <section className='flex flex-col justify-center items-center pb-14 px-6 lg:px-32' id='testimonials'>
      <h2 className='md:text-[30px] font-bold mb-3 text-center text-[28px]'>Customer Testimonials</h2>
      <p className='text-gray-500 mb-14 text-center'>Real stories from those who found home with us</p>
      <div>
        <div className='grid md:grid-cols-2 lg:grid-cols-3 md:justify-center text-center gap-8'>
          {testimonialsData.map((testimonial,index) => (
            <div key={index} className='border shadow-lg px-8 py-12 rounded'>
              <img src={testimonial.image} alt="" className='mx-auto w-[80px] mb-3' />
              <h3 className='text-[20px] text-gray-700 font-medium'>{testimonial.name}</h3>
              <p className='text-gray-500 text-[14px] font-medium'>{testimonial.position}</p>
              <div className='flex items-center justify-center gap-1 my-3'>
                {Array.from({length: testimonial.rating}, (item,index) => (
                  <img key={index} src={images.star_icon} alt="" />
                ))}
              </div>
              <p className='text-gray-600 text-[16px]'>{testimonial.description}</p>
            </div>
          ))}
        </div>
      </div>
      
    </section>
  )
}

export default Testimonials;
