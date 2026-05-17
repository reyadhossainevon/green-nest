import React, { Suspense } from 'react';
import { useLoaderData, Link } from 'react-router';

const Plants = () => {
    // Loads the full collection array from your data.json via your router configuration
    const allPlants = useLoaderData();

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            
            {/* Header / Intro Section */}
            <div className="text-center mb-12">
                <h1 className="text-4xl font-serif font-bold text-[#002B1B] mb-3">
                    Our Plant Collection
                </h1>
                <p className="text-gray-500 italic text-sm max-w-md mx-auto">
                    Explore our wide variety of indoor companions, from easy-care vines to dramatic tropical trees.
                </p>
            </div>

            {/* Optional Category Filter Row placeholder */}
            <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-3xl mx-auto">
                <input 
                    type="text" 
                    placeholder="Search for a plant..." 
                    className="input input-bordered w-full max-w-xs bg-white rounded-xl shadow-xs" 
                />
                <button className="btn text-white rounded-xl bg-[#059669] hover:bg-[#047857] border-none px-6">
                    All
                </button>
                <button className="btn btn-ghost bg-white text-gray-700 rounded-xl border border-gray-200 hover:bg-gray-100">
                    Air Purifier
                </button>
                <button className="btn btn-ghost bg-white text-gray-700 rounded-xl border border-gray-200 hover:bg-gray-100">
                    Tropical
                </button>
                <button className="btn btn-ghost bg-white text-gray-700 rounded-xl border border-gray-200 hover:bg-gray-100">
                    Succulent
                </button>
            </div>

            {/* Fallback boundary for loading state management */}
            <Suspense fallback={<div className="text-center py-12 text-lg font-semibold text-[#002B1B]">Loading plants collection...</div>}>
                
                {/* Responsive Card Grid System:
                  grid-cols-1: Mobile Layout
                  md:grid-cols-2: Tablet Layout
                  lg:grid-cols-4: Desktop Layout (matches Home style perfectly)
                  gap-8: Even structural grid gutters
                */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {allPlants && 
                        allPlants.map((singlePlant) => {
                            const { plantId, category, plantName, price, image, rating, availableStock } = singlePlant;

                            return (
                                <Link 
                                    to={`/plant-details/${plantId}`} 
                                    key={plantId}
                                    className="block max-w-[300px] mx-auto w-full group transition-transform duration-300 hover:-translate-y-1"
                                >
                                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden h-full flex flex-col justify-between">
                                        
                                        <div>
                                            {/* Media / Thumbnail Box */}
                                            <div className="relative h-[200px] w-full bg-[#f3f4f6] overflow-hidden">
                                                {/* Rating Indicator Badge */}
                                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 shadow-sm z-10">
                                                    <span className="text-[#059669] text-sm">★</span>
                                                    <span className="text-gray-800 font-semibold text-sm">
                                                        {rating ? rating.toFixed(1) : "4.8"}
                                                    </span>
                                                </div>

                                                <img
                                                    src={image}
                                                    alt={plantName}
                                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                    loading="lazy"
                                                />
                                            </div>

                                            {/* Info Context Content Container */}
                                            <div className="p-6 pb-0">
                                                <span className="text-[#059669] text-xs font-bold tracking-widest uppercase block mb-1">
                                                    {category}
                                                </span>

                                                <h3 className="text-2xl font-serif font-bold text-[#002B1B] mt-1 truncate" title={plantName}>
                                                    {plantName}
                                                </h3>

                                                <div className="flex items-center justify-between mt-4">
                                                    <span className="text-3xl font-bold text-[#002B1B]">${price}</span>
                                                    
                                                    {/* Adaptive Stock Availability Indicator */}
                                                    <span className={`text-xs font-semibold px-3 py-1 rounded-md ${
                                                        availableStock > 0 
                                                            ? 'bg-[#E6F9F1] text-[#059669]' 
                                                            : 'bg-red-50 text-red-600'
                                                    }`}>
                                                        {availableStock > 0 ? 'In Stock' : 'Out of Stock'}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Button Mockup Element */}
                                        <div className="p-6 pt-0 mt-auto">
                                            <div className="w-full mt-6 bg-[#ECFDF5] group-hover:bg-[#D1FAE5] text-[#065F46] font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-colors">
                                                View Details
                                                <span className="transition-transform group-hover:translate-x-1">→</span>
                                            </div>
                                        </div>

                                    </div>
                                </Link>
                            );
                        })
                    }
                </div>
            </Suspense>
        </div>
    );
};

export default Plants;