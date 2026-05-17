import React, { Suspense } from 'react';
import PlantsCare from '../PlantsCare/PlantsCare';

const PlantCare = ({ plantCareData }) => {
    console.log(plantCareData);
    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold text-center mb-8">Plant Care Tips</h1>


           <Suspense fallback={<div className="text-center py-10">Loading...</div>}>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {
                plantCareData.map(tip => <PlantsCare key={tip.id} tip={tip}></PlantsCare>)
            }
           </div>
           </Suspense>

        </div>
    );
};

export default PlantCare;