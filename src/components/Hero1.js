import React from 'react';
import main from '../assets/images/main.png'
const Hero1 = () => {
  return (
    <>
      <div className='mt-10 p-2 flex flex-col sm:flex-row justify-between'>
        <div className=' w-full text-wrap mt-24 ml-2 sm:ml-40'>
          <h1 className='font-bold text-4xl sm:text-6xl m-4 text-[#717171] stroke-slate-800 drop-shadow-md'>Lessons and insights </h1>
          <h1 className='text-4xl sm:text-6xl font-bold m-4 text-[#66BB69]'>from 8 years</h1>
          <p className='m-4 text-gray-400'>where to grow your business as a photographer: site or social media?</p>
          <a href="/" className='m-4 bg-[#66BB69] text-white p-3 rounded-md mt-32 '>Register</a>
        </div>
        <div className='mt-10 ml-6 items-center sm:mr-[14rem] sm:mt-12'>
          <img src={main} alt=""  className='w-[60%] ml-8 sm:mt-10 sm:w-96 sm:mr-52'/>
        </div>
      </div>
    </>
  );
}
export default Hero1;