import React from 'react';
import tesla from '../assets/images/tesla.png';
import logo1 from '../assets/images/logo1.png';
import logo2 from '../assets/images/logo2.png';
import logo3 from '../assets/images/logo3.png';
import logo4 from '../assets/images/logo4.png';
import logo5 from '../assets/images/logo5.png';
import logo6 from '../assets/images/logo6.png';
import logo7 from '../assets/images/logo7.png';

const Hero5 = () => {
    return (
        <>
            <div className='flex flex-col w-full sm:flex-row items-center border-4'>
                <div className='pl-10 ml-32 w-full'>
                    <img src={tesla} alt="" className='h-64' />
                </div>
                <div className='w-full text-wrap sm:mr-60 m-20'>
                    <p>Maecenas dignissim justo eget nulla rutrum molestie. Maecenas lobortis sem dui, vel rutrum risus tincidunt ullamcorper. Proin eu enim metus. Vivamus sed libero ornare, tristique quam in, gravida enim. Nullam ut molestie arcu, at hendrerit elit. Morbi laoreet elit at ligula molestie, nec molestie mi blandit. Suspendisse cursus tellus sed augue ultrices, quis tristique nulla sodales. Suspendisse eget lorem eu turpis vestibulum pretium. Suspendisse potenti. Quisque malesuada enim sapien, vitae placerat ante feugiat eget. Quisque vulputate odio neque, eget efficitur libero condimentum id. Curabitur id nibh id sem dignissim finibus ac sit amet magna.</p>

                    <h1 className='text-[#43A046] font-semibold text-lg'>Tim smith</h1>
                    <div className='flex justify-start '>
                        <img src={logo1} alt="" className='ml-0' />
                        <img src={logo2} alt="" className='m-4' />
                        <img src={logo3} alt="" className='m-4' />
                        <img src={logo4} alt="" className='m-4' />
                        <img src={logo5} alt="" className='m-4' />
                        <img src={logo6} alt="" className='m-4' />
                        <img src={logo7} alt="" className='m-4' />
                        <span className='mt-7 text-[#43A046] font-semibold text-sm'>Meet all customers</span>
                        <span className='mt-7 ml-2 text-[#2aa52e]'>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                        </svg>
                        </span>

                    </div>
                </div>
            </div>
        </>
    );
}

export default Hero5;
