import React, { Suspense } from 'react';
import HomePlant from '../HomePlant/HomePlant';

const HomePlants = ({ data }) => {
    // We only take the first 8 items from the data array
    const displayedPlants = data.slice(0, 8);

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-4xl font-serif font-bold text-center text-[#002B1B] mb-10">
                Top Rated Indoor Plants
            </h1>

            <Suspense fallback={<div className="text-center py-10">Loading...</div>}>
                {/* grid-cols-1: 1 column on mobile
                  md:grid-cols-2: 2 columns on tablets
                  lg:grid-cols-4: 4 columns on desktops (as requested)
                  gap-8: spacing between cards
                */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {
                        displayedPlants.map((singlePlant) => (
                            <HomePlant 
                                key={singlePlant.plantId} 
                                singlePlant={singlePlant} 
                            />
                        ))
                    }
                </div>
            </Suspense>
        </div>
    );
};

export default HomePlants;