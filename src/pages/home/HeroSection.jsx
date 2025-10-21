import React, { useState } from 'react';
import { FiArrowRight } from "react-icons/fi";
import { FaRegCirclePlay } from "react-icons/fa6";
import shantoImg from "../../assets/shanto.jpg";

const HeroSection = () => {
  const [showModal, setShowModal] = useState(false);

  const openModal = () => setShowModal(true);
  const closeModal = () => setShowModal(false);

  return (
    <div className="bg-gray-200">
      <div className="max-w-screen-2xl container mx-auto py-20 px-5 flex flex-col lg:flex-row justify-between items-center">
        
        <div className="lg:w-1/2 text-center">
          <h1 className='text-4xl font-bold text-gray-800 mb-4'>
            Creative Web Design <br /> For Businesses
          </h1>
          <p>
            Join thousands of businesses already growing with our solution.
            Let's help you take your business to the next level!
          </p>

          <div className='flex flex-col md:flex-row justify-center gap-4 lg:justify-start mt-6'>
            <button className='bg-blue-600 font-bold text-white px-6 py-3 rounded-md flex justify-center items-center space-x-2 hover:bg-blue-700 transition'>
              <span>Get Started</span>
              <FiArrowRight />
            </button>
            <button className='border font-bold border-blue-600 px-6 py-3 rounded-md hover:bg-blue-600 hover:text-white text-blue-600 transition'>
              Contact Us
            </button>
          </div>
        </div>

        <div className='lg:w-1/2 mt-10 lg:mt-0 flex justify-end relative'>
          <div className='shadow-2xl relative group'>
            <img src={shantoImg} alt="shanto image" />
            <button
              onClick={openModal}
              className='absolute inset-0 flex items-center justify-center rounded-lg group-hover:opacity-75 transition z-0'
            >
              <FaRegCirclePlay className='text-white text-5xl hover:text-blue-600' />
            </button>
          </div>
        </div>

        {showModal && (
          <div className='fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 px-2'>
            <div className='bg-white p-5 rounded-lg shadow-lg relative max-w-xl w-full overflow-y-auto'>
              <button onClick={closeModal} className='absolute top-3 right-3 text-gray-800 text-2xl hover:text-red-500'>&times;</button>
              <iframe
                className='w-full aspect-video'
                src="https://www.youtube.com/embed/JUwePydwbUI?si=aoQHmU2yDKZj_ax3"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default HeroSection;
