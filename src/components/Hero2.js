import React from 'react';
import logo1 from '../assets/images/logo1.png';
import logo2 from '../assets/images/logo2.png';
import logo3 from '../assets/images/logo3.png';
import logo4 from '../assets/images/logo4.png';
import logo5 from '../assets/images/logo5.png';
import logo6 from '../assets/images/logo6.png';
import logo7 from '../assets/images/logo7.png';
import icon from '../assets/icons/icon.png'
import icon1 from '../assets/icons/icon1.png'
import icon2 from '../assets/icons/icon2.png'

const Hero2 = () => {
    return (
        <>
        <div className='flex flex-col items-center mt-36'>
            <div className='text-center -ml-1 text-wrap pl-[26px]'>
                <h1 className='text-center font-bold text-3xl'>Our clients</h1>
                <p className='text-center text-lg'>We have been working with some Fortune 500+ clients</p>
            </div>
            <div className='flex '>
                <img src={logo1} alt="" className='m-24'/>
                <img src={logo2} alt="" className='m-24'/>
                <img src={logo3} alt="" className='m-20'/>
                <img src={logo4} alt="" className='m-20'/>
                <img src={logo5} alt="" className='m-20'/>
                <img src={logo6} alt="" className='m-20'/>
                <img src={logo7} alt="" className='m-20'/>
            </div>
            <div className='text-center ml-[2rem]'>
                <h1 className='text-4xl font-semibold'>Manage your entire community</h1>
                <h1 className='text-4xl font-semibold'>in a single system</h1>
                <p className='text-base'>Who is Nextcent suitable for?</p>
            </div>
        </div>

        <div className='grid grid-cols-1 sm:flex-row  sm:flex gap-15 justify-center	ml-[98px] sm:gap-40'>
            <div className='m-10 justify-center'>
                <img src={icon} alt=""  className=''/>
                <h1 className='font-bold text-xl'>Membership</h1>
                <h1 className='font-bold text-xl'>Organisations</h1>
                <p className=''>Our membership management <br /> software provides full automation of <br /> membership renewals and payments</p>
            </div>
            <div className='m-10'>
                <img src={icon1} alt="" />
                <h1 className='font-bold text-xl'>National</h1>
                <h1 className='font-bold text-xl'>Associations</h1>
                <p>Our membership management <br /> software provides full automation of <br /> membership renewals and payments</p>
            </div>
            <div className='m-10'>
                <img src={icon2} alt="" />
                <h1 className='font-bold text-xl'>Clubs And </h1>
                <h1 className='font-bold text-xl'>Groups</h1>
                <p>Our membership management <br /> software provides full automation of <br /> membership renewals and payments</p>
            </div>
        </div>
        </>
    );
}

export default Hero2;
