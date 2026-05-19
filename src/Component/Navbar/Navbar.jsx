import React, { useContext } from 'react';
import Logo from '../../assets/logo.png';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../../Provider/AuthProvider'; 

const Navbar = () => {
    const { user, logOut } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logOut()
            .then(() => {
                alert("You have logged out successfully!");
                navigate("/");
            });
    };

    return (
        <div className='max-w-7xl mx-auto'>
            <div className="navbar bg-base-100 shadow-sm px-4">
                <div className="navbar-start">
                    {/* Mobile Dropdown */}
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> 
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> 
                            </svg>
                        </div>
                        <ul tabIndex="-1" className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <li className='font-bold'><Link to="/">Home</Link></li>
                            <li className='font-bold'><Link to="/plants">Plants</Link></li>
                            <li className='font-bold'><Link to="/profile">My Profile</Link></li>
                        </ul>
                    </div>

                    <div className='flex items-center'>
                        <img className='h-20 w-20' src={Logo} alt="Logo" />
                        <Link to="/" className="text-green-700 font-bold text-2xl">GreenNest</Link>
                    </div>
                </div>

                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 font-semibold text-stone-700">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/plants">Plants</Link></li>
                        <li><Link to="/profile">My Profile</Link></li>
                    </ul>
                </div>

                {/* Conditional Auth UI State Rendering */}
                <div className="navbar-end">
                    {user ? (
                        <div className="flex items-center gap-3">
                            {/* Hi User Name display string */}
                            <span className="text-sm font-bold text-stone-700 hidden sm:inline">
                                Hi, {user.displayName || "User"}
                            </span>
                            
                            {/* User Profile Avatar Circle */}
                            <div className="w-10 h-10 rounded-full border-2 border-emerald-600 overflow-hidden shadow-xs cursor-pointer" onClick={() => navigate('/profile')}>
                                <img 
                                    src={user.photoURL || "https://i.ibb.co/vxs99XN/default-avatar.png"} 
                                    alt="User Avatar" 
                                    className="w-full h-full object-cover"
                                    onError={(e) => { e.target.src = "https://placeholder.co/150" }}
                                />
                            </div>

                            <button 
                                onClick={handleLogout} 
                                className="btn btn-sm btn-outline border-stone-300 rounded-xl hover:bg-red-50 hover:text-red-600 hover:border-red-200 font-bold px-4"
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center">
                            <Link to="/auth/login" className='mr-4 font-semibold text-stone-700 hover:text-green-700 transition-colors'>
                                Login
                            </Link>
                            <Link to="/auth/register" className="btn bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl border-none px-5">
                                Register
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Navbar;