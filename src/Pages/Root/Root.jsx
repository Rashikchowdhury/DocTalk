import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../../components/Navbar/Navbar';

const Root = () => {
    return (
        <div className='w-[80vw] m-auto mt-3'>
            <Navbar></Navbar>
            <Outlet></Outlet>
        </div>
    );
};

export default Root;