import React from 'react';
import { Outlet, Link } from 'react-router';

const AuthLayout = () => {
    return (
        <div className="min-h-screen bg-stone-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md text-center mb-6">
                <Link to="/" className="text-3xl font-sans font-black text-emerald-800 tracking-tight">
                    GreenNest
                </Link>
                <p className="mt-1 text-xs text-stone-500 uppercase tracking-wider font-bold">
                    Pure Air • Better Living
                </p>
            </div>

            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-6 shadow-sm border border-stone-100 rounded-[2rem] sm:px-10">
                    {/* Children routes (Login/Register) will swap in right here */}
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default AuthLayout;