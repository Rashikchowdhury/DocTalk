import React from 'react';

const Doctor = ({ doctor }) => {
    const { name, img, qualification, specialty, graduation, reg_no } = doctor
    return (
        <div>
            <div className='bg-base-200 rounded-xl p-6 w-96'>
                <div className='flex justify-center'>
                    <img src={img} alt="" className='w-[80%] h-72 object-cover object-top rounded-xl' />
                </div>
                <div></div>
                <h1>{name}</h1>
                <p>{qualification}- {graduation}</p>
                <div></div>
                <p></p>
                <div className='flex flex-col'>
                    <button className="btn bg-blue-500 text-white">View Details</button>
                </div>
            </div>
        </div>
    );
};

export default Doctor;