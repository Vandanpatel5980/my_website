import React from 'react';
import insta from "../assets/icons/insta.png";
import browser from "../assets/icons/browser.png";
import youtube from "../assets/icons/youtube.png";
import twiteer from "../assets/icons/twiteer.png";
import Logo from '../assets/images/l1.png';
const Footer = () => {
    return (
        <>
            <div className='bg-black w-full h-auto text-white flex sm:justify-between '>
                <div className='flex flex-col sm:w-2/4 sm:p-6'>
                    <img src={Logo} alt="" className='sm:w-48' />
                    <span className='p-3 mt-4'>Copyright © 2020 Nexcent ltd.</span>
                    <span className='p-3'>All rights reserved</span>
                    <div className='flex sm:flex-row'>
                        <img src={insta} alt="" />
                        <img src={browser} alt="" />
                        <img src={youtube} alt="" />
                        <img src={twiteer} alt="" />
                    </div>
                </div>
                <div className='flex sm:ml-26'>

                    <ul className=''>
                        <li className='text-lg font-bold p-2.5'>Company</li>
                        <li className='p-2.5'>About us</li>
                        <li className='p-2.5'>Blog</li>
                        <li className='p-2.5'>Contact</li>
                        <li className='p-2.5'>Pricing</li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li className='text-lg font-bold p-2.5'>Support</li>
                        <li className='p-2.5'>About us</li>
                        <li className='p-2.5'>Blog</li>
                        <li className='p-2.5'>Contact</li>
                        <li className='p-2.5'>Pricing</li>
                    </ul>
                </div>
                <div className='flex flex-col w-64'>
                    <span className='text-lg font-bold'>Stay up to date</span>
                    <input type="text" placeholder='Your email address' className='mt-6 p-2 w-36' />
                </div>

            </div>
        </>
    );
}

export default Footer;
