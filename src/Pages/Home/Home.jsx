import React, { Suspense } from 'react';
import Banner from '../../components/Banner/Banner';
import Doctors from '../../components/Doctors/Doctors';
import ServiceCount from '../../components/ServiceCount/ServiceCount';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <Doctors></Doctors>
            <ServiceCount></ServiceCount>
        </div>
    );
};

export default Home;