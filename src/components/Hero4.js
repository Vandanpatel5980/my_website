import React from 'react';
import pana from '../assets/images/pana.png';
const Hero4 = () => {
    return (
        <>
            <div className='ml-10 grid grid-cols-1 w-full sm:grid sm:grid-cols-2 '>
                <div className='ml-6'>
                    <img src={pana} alt="" />
                </div>
                <div className='w-full p-20 mr-32 gap-5 '>
                    <h1 className='text-3xl font-bold'>How to design your site footer like we did</h1>
                    <p className='mt-6 mb-6'>Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor, augue nec tincidunt molestie, massa nunc varius arcu, at scelerisque elit erat a magna. Donec quis erat at libero ultrices mollis. In hac habitasse platea dictumst. Vivamus vehicula leo dui, at porta nisi facilisis finibus. In euismod augue vitae nisi ultricies, non aliquet urna tincidunt. Integer in nisi eget nulla commodo faucibus efficitur quis massa. Praesent felis est, finibus et nisi ac, hendrerit venenatis libero. Donec consectetur faucibus ipsum id gravida.</p>
                    <a href="/" className='bg-[#43A046] text-white p-2 mt-2 rounded-md	'>Learn More</a>
                </div>
                

            </div>
        </>
    );
}

export default Hero4;
