import React from 'react';
import wal1 from '../assets/images/wal1.png';
import wal2 from '../assets/images/wal2.png';
import wal3 from '../assets/images/wal3.png';
const Hero6 = () => {
    return (
        <>
            <div>
                <div className='text-center p-10'>
                    <h1 className='font-bold text-2xl'>Caring is the new marketing</h1>
                    <p className='w-1/2 text-center ml-16 sm:ml-96'>The Nexcent blog is the best place to read about the latest membership insights, trends and more. See who's joining the community, read about how our community are increasing their membership income and lot's more.​</p>
                </div>


                {/* Card */}
                <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 justify-between ml-20 sm:ml-72'>
                    <div>
                        <div className='w-60 border-2 relative top-14'>
                            <img src={wal1} alt="" className='w-60' />
                        </div>
                        <div className='bg-gray-100 w-56 ml-2 text-center relative z-{-2} p-2'>
                            <p>Creating Streamlined Safeguarding Processes with OneRen</p>
                            <span className='mt-7 inline-flex text-[#2aa52e] font-semibold'>Read More
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                                </svg>
                            </span>
                        </div>
                    </div>
                    <div>
                        <div className='w-60 border-2 relative top-14'>
                            <img src={wal2} alt="" className='w-60' />
                        </div>
                        <div className='bg-gray-100 w-56 ml-2 text-center relative z-{-1} p-2'>
                            <p>What are your safeguarding responsibilities and how can you manage them?</p>
                            <span className='mt-7 inline-flex text-[#2aa52e] font-semibold'>Read More
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                                </svg>
                            </span>
                        </div>
                    </div>
                    <div>
                        <div className='w-60 border-2 relative top-14'>
                            <img src={wal3} alt="" className='w-60' />
                        </div>
                        <div className='bg-gray-100 w-56 ml-2 text-center relative z-{-1} p-2'>
                            <p>Revamping the Membership Model with Triathlon Australia</p>
                            <span className='mt-7 inline-flex text-[#2aa52e] font-semibold'>Read More
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                                </svg>
                            </span>
                        </div>
                    </div>

                </div>
            </div>

            <div className='mt-10 w-full bg-gray-300 h-80 grid grid-cols-1 justify-center'>

                <h1 className='text-4xl mt-4 text-center  text-wrap ml-10'>Pellentesque suscipit fringilla libero eu.</h1>
                <div className='ml-[142px] sm:ml-[297px]'>
                <a href="/" className='flex bg-[#43A046] w-32 h-10 text-white  p-2 sm:ml-96'>Get a Demo <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                </svg> </a>
                </div>
            </div>
        </>
    );
}

export default Hero6;
