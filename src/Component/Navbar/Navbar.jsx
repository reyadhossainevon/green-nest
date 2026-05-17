import React from 'react';
import Logo from '../../assets/logo.png';
import { Link } from 'react-router';

const Navbar = () => {
    return (
        <div className='max-w-7xl mx-auto'>
            <div className="navbar bg-base-100 shadow-sm">
                <div className="navbar-start">
                    {/* Mobile Dropdown Menu */}
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> 
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> 
                            </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <li className='font-bold'>
                                <Link to="/">Home</Link>
                            </li>
                            <li className='font-bold'>
                                <Link to="/plants">Plants</Link>
                            </li>
                            <li><a>My Profile</a></li>
                        </ul>
                    </div>

                    {/* Logo and Brand Name */}
                    <div className='flex items-center '>
                        <img className='h-20 w-20' src={Logo} alt="" />
                        <Link to="/" className="text-xl text-green-700 font-bold text-2xl">GreenNest</Link>
                    </div>
                </div>

                {/* Desktop Menu (Fix applied here) */}
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 font-semibold">
                        <li>
                            <Link to="/">Home</Link>
                        </li>
                        <li>
                            <Link to="/plants">Plants</Link>
                        </li>
                        <li><a>My Profile</a></li>
                    </ul>
                </div>

                <div className="navbar-end">
                    <h1 className='mr-4 cursor-pointer hover:text-green-700 transition'>Login</h1>
                    <a className="btn">Register</a>
                </div>
            </div>
        </div>
    );
};

export default Navbar;