import React from 'react';
import Hero from '../../../Component/Hero/Hero';
import HomePlants from '../../HomePlants/HomePlants';
import { useLoaderData } from 'react-router';
import PlantCare from '../../../Component/PlantCare/PlantCare';
import GreenXperts from '../../../Component/GreenXperts/GreenXperts';



const Home = () => {
    const { plants, plantCare } = useLoaderData();

    return (
        <div>
            <Hero />
            <HomePlants data={plants} />
            <PlantCare plantCareData={plantCare} />
            <GreenXperts></GreenXperts>
        </div>
    );
};

export default Home;