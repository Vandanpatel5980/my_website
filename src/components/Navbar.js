import React from 'react';
import logo from '../assets/images/Logo.png'
const Navbar = () => {
    return (
        <nav className=''>
        <div className='flex xl:justify-between mt-4 '>
            <div>
                <img src={logo} alt="" className='ml-14 max-w-md' />
            </div>
            <div className=''>
                <a href="/" className='m-4 hover:text-[#28CB8B]'>Home</a>
                <a href="/" className='m-4 hover:text-[#28CB8B]'>Service</a>
                <a href="/" className='m-4 hover:text-[#28CB8B]'>Feature</a>
                <a href="/" className='m-4 hover:text-[#28CB8B]'>Product</a>
                <a href="/" className='m-4 hover:text-[#28CB8B]'>Testimonial</a>
                <a href="/" className='m-4 hover:text-[#28CB8B]'>FAQ</a>
            </div>
            <div className=''>
                <a href="/" className='m-4 text-[#28CB8B] hover:bg-[#66BB69] hover:text-white hover:rounded-md duration-700 p-3'>Login</a>
                <a href="/" className='m-4 bg-[#66BB69] hover:bg-transparent hover:text-[#28CB8B] w-24 p-3 rounded-md text-white hover:duration-700'>Sign up</a>
            </div>
            <div className='hidden'>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>

            </div>
        </div>
        </nav>
    );
}

export default Navbar;
