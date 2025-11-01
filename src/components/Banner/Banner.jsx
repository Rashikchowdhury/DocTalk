import React from 'react';
import bannerImg from "../../assets/banner-img-1.png"

const Banner = () => {
    return (
        <div>
            <div className='text-center space-y-8 border-2 rounded-xl p-20 border-gray-200'>
                <h1 className='text-5xl font-bold w-[70%] m-auto mb-4'>Dependable Care, Backed by Trusted Professionals.</h1>
                <p className='text-gray-500'>
                    Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
                </p>
                <div className='flex gap-3 items-center justify-center'>
                    <input type="text" placeholder="Type here" className="input rounded-full w-[40%]" />
                    <button className='btn rounded-full text-white bg-blue-500'>Search Mow</button>
                </div>
                <div className='flex justify-center gap-10'>
                    <img src={bannerImg} alt="" />
                    <img src={bannerImg} alt="" />
                </div>
            </div>
        </div>
    );
};

export default Banner;