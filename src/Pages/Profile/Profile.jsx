import React, { useContext } from 'react';
import { AuthContext } from '../../Provider/AuthProvider';

const Profile = () => {
    const { user } = useContext(AuthContext);

    return (
        <div className="max-w-4xl mx-auto my-10 p-4">
            {/* Main Wrapper Layout Card */}
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-stone-100 pb-8">
                {/* Header Profile Green Accent Banner */}
                <div className="h-44 bg-emerald-600 w-full relative"></div>

                {/* Info Container Layout block */}
                <div className="px-8 -mt-16 flex flex-col items-center sm:items-start sm:flex-row gap-6 relative z-10">
                    <img 
                        className="w-32 h-32 rounded-2xl border-4 border-white object-cover bg-white shadow-md"
                        src={user?.photoURL || "https://placeholder.co/150"} 
                        alt="Profile" 
                    />
                    
                    <div className="pt-16 flex-1 text-center sm:text-left">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-center sm:justify-start">
                            <h1 className="text-2xl font-black text-stone-900">{user?.displayName || "Anonymous User"}</h1>
                            <span className="badge bg-emerald-100 text-emerald-800 font-bold border-none text-xs px-2.5 py-1 rounded-md self-center">✓ Verified</span>
                        </div>
                        <p className="text-stone-500 text-sm mt-1">{user?.email}</p>
                    </div>

                    <div className="pt-16">
                        <button className="btn bg-stone-900 hover:bg-stone-800 text-white font-bold rounded-xl px-6 border-none shadow-xs text-xs">
                            Edit Profile
                        </button>
                    </div>
                </div>

                {/* Dashboard Meta Metric Badges */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 px-8 mt-10">
                    <div className="bg-stone-50 border border-stone-100 p-4 rounded-2xl flex items-center gap-3">
                        <div className="bg-emerald-100 p-2.5 rounded-xl text-emerald-700 font-bold text-lg">🌿</div>
                        <div>
                            <p className="text-[10px] uppercase tracking-wider text-stone-400 font-bold">Status</p>
                            <p className="text-sm font-black text-stone-800">Garden Master</p>
                        </div>
                    </div>

                    <div className="bg-stone-50 border border-stone-100 p-4 rounded-2xl flex items-center gap-3">
                        <div className="bg-blue-100 p-2.5 rounded-xl text-blue-700 font-bold text-lg">💧</div>
                        <div>
                            <p className="text-[10px] uppercase tracking-wider text-stone-400 font-bold">Plants Adopted</p>
                            <p className="text-sm font-black text-stone-800">12 Beautiful Souls</p>
                        </div>
                    </div>

                    <div className="bg-stone-50 border border-stone-100 p-4 rounded-2xl flex items-center gap-3">
                        <div className="bg-purple-100 p-2.5 rounded-xl text-purple-700 font-bold text-lg">⭐</div>
                        <div>
                            <p className="text-[10px] uppercase tracking-wider text-stone-400 font-bold">Loyalty Level</p>
                            <p className="text-sm font-black text-stone-800">Emerald Tier</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;