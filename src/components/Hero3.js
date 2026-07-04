import React from 'react';
import icon3 from '../assets/icons/icon3.png';
import icon4 from '../assets/icons/icon4.png';
import icon5 from '../assets/icons/icon5.png';
import icon6 from '../assets/icons/icon6.png';


const Hero3 = () => {
    return (
        <>
            <div className='border-2 w-full h-auto sm:h-60 flex flex-col sm:flex-row justify-between p-6'>
                <div className='ml-12 w-full items-center sm:ml-48 '>
                    <h1 className='text-4xl font-bold'>Helping a local</h1>
                    <h1 className='text-4xl text-[#66BB69] font-semibold'>business reinvent itself</h1>
                    <p>We reached here with our hard work and dedication</p>
                </div>

                <div className='mr-12 ml-12 grid grid-cols-2 gap-16 sm:mr-48 sm:gap-20' >
                    <div className='flex w-auto'>
                        <img src={icon3} alt="Icon 3" className='h-14'/>
                        <span className='text-sm'>2,245,341 <br />Members</span>
                    </div>
                    <div className='flex '>
                        <img src={icon4} alt="Icon 3" className='h-14'/>
                        <span>46,233 <br />Clubs</span>
                    </div>
                    <div className='flex w-auto text-nowrap'>
                        <img src={icon5} alt="Icon 3" className='h-14'/>
                        <span>8,245,341 <br />Event Bookings</span>
                    </div>
                    <div className='flex '>
                        <img src={icon6} alt="Icon 3" className='h-14'/>
                        <span>10,245,341 <br />Payments</span>
                    </div>
                </div>


            </div>
        </>
    );
}

export default Hero3;
