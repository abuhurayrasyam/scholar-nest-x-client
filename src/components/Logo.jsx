import React from 'react';
import logo from '../assets/logo.png';
import { Link } from 'react-router';

const Logo = () => {
    return (
        <Link to={'/'}>
            <div className='flex items-end'>
                <img className='mb-2 h-8 lg:h-10' style={{ transform: 'rotate(-25deg)' }} src={logo} alt="" />
                <p className='text-sm lg:text-xl text-neutral -ml-3 font-extrabold'>Scholar<span className='text-primary'>NestX</span></p>
            </div>
        </Link>
    );
};

export default Logo;