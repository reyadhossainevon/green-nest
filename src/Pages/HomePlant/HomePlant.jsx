import React from 'react';
import { Link } from 'react-router';

const HomePlant = ({ singlePlant }) => {
    const { plantId, category, plantName, price, image, rating } = singlePlant;

    return (
        /* The Link wraps everything, making the entire card a clickable surface */
        <Link 
            to={`/plant-details/${plantId}`} 
            className="block max-w-[300px] mx-auto mt-5 transition-transform hover:-translate-y-1"
        >
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden group h-full">
                {/* Image & Rating Badge Container */}
                <div className="relative h-[200px] w-full bg-[#f3f4f6]">
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 shadow-sm z-10">
                        <span className="text-[#059669] text-sm">★</span>
                        <span className="text-gray-800 font-semibold text-sm">{rating || "4.8"}</span>
                    </div>

                    <img
                        src={image}
                        alt={plantName}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                </div>

                {/* Card Details Content */}
                <div className="p-6">
                    <span className="text-[#059669] text-xs font-bold tracking-widest uppercase">
                        {category}
                    </span>

                    <h3 className="text-2xl font-serif font-bold text-[#002B1B] mt-2 truncate">
                        {plantName}
                    </h3>

                    <div className="flex items-center justify-between mt-4">
                        <span className="text-3xl font-bold text-[#002B1B]">${price}</span>
                        <span className="bg-[#E6F9F1] text-[#059669] text-xs font-semibold px-3 py-1 rounded-md">
                            In Stock
                        </span>
                    </div>

                    {/* Interactive Action Button Style */}
                    <div className="w-full mt-6 bg-[#ECFDF5] group-hover:bg-[#D1FAE5] text-[#065F46] font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-colors">
                        View Details
                        <span className="transition-transform group-hover:translate-x-1">→</span>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default HomePlant;