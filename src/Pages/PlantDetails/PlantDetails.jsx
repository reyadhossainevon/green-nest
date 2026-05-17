import React from 'react';
import { useLoaderData, useParams, Link } from 'react-router';

const PlantDetails = () => {
    // 1. Get the plantId parameter from the URL path (/plant-details/:plantId)
    const { plantId } = useParams();
    
    // 2. Access the array of plants loaded by your router configuration
    const allPlants = useLoaderData();

    // 3. Robust Type-Safe Matching: Converts both IDs to strings to make sure they match perfectly
    const plant = allPlants?.find(p => {
        const currentId = p.plantId || p.id;
        return String(currentId) === String(plantId);
    });

    // Friendly UI fallback page if the plant matching fails or data hasn't fully loaded
    if (!plant) {
        return (
            <div className="text-center py-24 bg-stone-50 min-h-screen flex flex-col items-center justify-center gap-4">
                <h2 className="text-2xl font-serif font-bold text-stone-800">
                    Looking for Plant #{plantId}...
                </h2>
                <p className="text-stone-500 max-w-sm text-sm">
                    We couldn't locate this specific plant in our current catalog. Please check back shortly or browse our main inventory.
                </p>
                <Link to="/plants" className="btn bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl border-none px-6 mt-2">
                    Back to Catalog
                </Link>
            </div>
        );
    }

    // Destructure properties from our matched plant object with fallback defaults to prevent rendering crashes
    const { 
        plantName = "Unknown Plant", 
        category = "Indoor", 
        price = "0", 
        rating = 4.8, 
        availableStock = 0, 
        careLevel = "Easy", 
        description = "No description available.", 
        image, 
        providerName = "GreenNest Supplier" 
    } = plant;

    return (
        <div className="bg-stone-50/50 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                
                {/* Back Navigation Link */}
                <div className="mb-6">
                    <Link to="/plants" className="inline-flex items-center gap-2 text-stone-600 hover:text-stone-900 font-medium text-sm transition-colors">
                        <span>←</span> Back to Catalog
                    </Link>
                </div>

                {/* Main Split Layout Panel */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    
                    {/* LEFT CONTAINER: Image Display & Dynamic Rating Badge */}
                    <div className="lg:col-span-5 relative w-full bg-white rounded-[2rem] p-6 shadow-xs border border-stone-100 flex justify-center items-center">
                        {/* Dynamic Rating Badge Layer */}
                        <div className="absolute top-8 right-8 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl flex flex-col items-center shadow-xs border border-stone-100 z-10">
                            <span className="text-amber-500 font-bold text-lg leading-none">
                                ★ {typeof rating === 'number' ? rating.toFixed(1) : rating}
                            </span>
                            <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider mt-0.5">Top Rated</span>
                        </div>

                        {/* Plant Media Frame */}
                        <div className="w-full aspect-square max-h-[420px] rounded-2xl overflow-hidden bg-stone-50 flex items-center justify-center">
                            {image ? (
                                <img 
                                    src={image} 
                                    alt={plantName} 
                                    className="w-full h-full object-cover mix-blend-multiply" 
                                />
                            ) : (
                                <div className="text-stone-300 text-xs">No Image Available</div>
                            )}
                        </div>
                    </div>

                    {/* RIGHT CONTAINER: Details and Interactive Consultation Form */}
                    <div className="lg:col-span-7 flex flex-col gap-6">
                        
                        {/* Categorization Badges and Core Identity */}
                        <div>
                            <div className="flex flex-wrap items-center gap-2 mb-3">
                                <span className="bg-emerald-50 text-emerald-700 font-bold text-xs tracking-wider uppercase px-3 py-1 rounded-full border border-emerald-100">
                                    {category}
                                </span>
                                <span className="bg-stone-100 text-stone-600 font-bold text-xs tracking-wider uppercase px-3 py-1 rounded-full">
                                    STOCK: {availableStock}
                                </span>
                            </div>
                            
                            <h1 className="text-4xl sm:text-5xl font-sans font-black text-stone-900 tracking-tight">
                                {plantName}
                            </h1>
                            
                            <p className="text-3xl font-black text-emerald-600 mt-3">
                                ${price}
                            </p>
                        </div>

                        {/* Plant Dynamic Description Card */}
                        <div className="flex items-start gap-4 bg-stone-50/80 rounded-2xl p-4 border border-stone-100">
                            <div className="text-stone-400 mt-0.5">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 111.063 1.06l-.041.02a.75.75 0 01-1.064-1.06zM12 22.5c5.799 0 10.5-4.701 10.5-10.5S17.799 1.5 12 1.5 1.5 6.201 1.5 12 6.201 22.5 12 22.5z" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-0.5">Description</h4>
                                <p className="text-stone-600 text-sm leading-relaxed">
                                    {description}
                                </p>
                            </div>
                        </div>

                        {/* Structural Specification Badges Grid */}
                        <div className="grid grid-cols-2 gap-4 bg-white border border-stone-100 rounded-2xl p-5 shadow-xs">
                            <div>
                                <span className="text-xs text-stone-400 block font-bold uppercase tracking-wider mb-0.5">Care Level</span>
                                <span className="text-base font-bold text-stone-800">{careLevel}</span>
                            </div>
                            <div>
                                <span className="text-xs text-stone-400 block font-bold uppercase tracking-wider mb-0.5">Provider</span>
                                <span className="text-base font-bold text-stone-800">{providerName}</span>
                            </div>
                        </div>

                        {/* Consultation Booking Area */}
                        <div className="mt-4 border-t border-stone-200/60 pt-6">
                            <h3 className="text-xl font-bold text-stone-900 mb-1">
                                Book Expert Consultation
                            </h3>
                            <p className="text-stone-500 text-xs mb-5">
                                Get personalized care advice from our botanists.
                            </p>

                            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    
                                    {/* User Name Form Input */}
                                    <div className="form-control w-full">
                                        <label className="label py-1">
                                            <span className="label-text font-bold text-[11px] uppercase tracking-wider text-stone-500">Your Name</span>
                                        </label>
                                        <div className="input input-bordered flex items-center gap-2 bg-white rounded-xl shadow-xs border border-stone-200 px-3 h-12">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4 text-stone-400">
                                                <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM12.735 14c.618 0 1.093-.561.872-1.139a6.002 6.002 0 0 0-11.215 0c-.22.578.254 1.139.872 1.139h9.471Z" />
                                            </svg>
                                            <input type="text" placeholder="Reyad Hossain" className="grow text-sm text-stone-800 bg-transparent outline-hidden border-none" />
                                        </div>
                                    </div>

                                    {/* User Email Form Input */}
                                    <div className="form-control w-full">
                                        <label className="label py-1">
                                            <span className="label-text font-bold text-[11px] uppercase tracking-wider text-stone-500">Your Email</span>
                                        </label>
                                        <div className="input input-bordered flex items-center gap-2 bg-white rounded-xl shadow-xs border border-stone-200 px-3 h-12">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4 text-stone-400">
                                                <path d="M2.5 3A1.5 1.5 0 0 0 1 4.5v.793c.026.009.051.02.076.032L7.674 8.51c.206.1.446.1.652 0l6.598-3.185A.755.755 0 0 1 15 5.293V4.5A1.5 1.5 0 0 0 13.5 3h-11Z" />
                                                <path d="M15 6.954 8.978 9.86a2.25 2.25 0 0 1-1.956 0L1 6.954V11.5A1.5 1.5 0 0 0 2.5 13h11a1.5 1.5 0 0 0 1.5-1.5V6.954Z" />
                                            </svg>
                                            <input type="email" placeholder="reyadhasan266@gmail.com" className="grow text-sm text-stone-800 bg-transparent outline-hidden border-none" />
                                        </div>
                                    </div>

                                </div>

                                {/* Form Action Buttons */}
                                <button type="submit" className="w-full btn bg-stone-900 hover:bg-stone-800 text-white font-bold rounded-xl py-4 h-auto min-h-0 border-none transition-transform active:scale-99 flex items-center justify-center gap-2 shadow-xs mt-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
                                    </svg>
                                    Book Now
                                </button>
                            </form>
                        </div>

                    </div>

                </div>
            </div>
        </div>
    );
};

export default PlantDetails;