import React , { useRef } from 'react';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { images, projectsData } from '../assets/assets';
import Slider from "react-slick";

const Projects = () => {

  let sliderRef = useRef(null);
  const next = () => {
    sliderRef.slickNext();
  };
  const previous = () => {
    sliderRef.slickPrev();
  };

  const settings = {
    dots: true,
    infinite: true,
    focusOnSelect: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 2,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          infinite: true,
          dots: true
        }
      },
    ]
  };

  return (
    <section className='px-6 pb-20 lg:px-32' id='projects'>
      <h2 className='md:text-[30px] font-bold mb-3 text-center text-[28px]'>Projects Completed</h2>
      <p className='text-gray-500 mb-14 text-center'>Crafting spaces, building legacies - Explore our portfolio</p>
      <div className='flex justify-end gap-2 mb-9'>
        <button onClick={previous} className='button bg-gray-200 px-3 py-2 rounded-full'>
          <img src={images.left_arrow} alt="" className='w-[10px]' />
        </button>
        <button onClick={next} className='button bg-gray-200 px-3 py-2 rounded-full'>
          <img src={images.right_arrow} alt="" className='w-[10px]' />
        </button>
      </div>
      <div className='slider-container'>
        <Slider 
          ref={slider => {
            sliderRef = slider;
          }}
          {...settings}>
          {projectsData.map((project,index) => (
            <div key={index} className='border shadow-lg rounded'>
              <div className='w-full'>
                <img src={project.image} alt="" className='w-full lg:h-[400px] h-auto rounded-t' />
              </div>
              <div className='px-8 py-7'>
                <h2 className='text-[19px] text-gray-800 font-bold'>{project.title}</h2>
                <div className='flex items-center gap-3 text-[16px] font-medium'>
                  <p className='text-gray-500'>{project.location}</p> <span className='text-gray-500'>|</span>
                  <p className='text-gray-500'>{project.price}</p>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  )
}

export default Projects;
