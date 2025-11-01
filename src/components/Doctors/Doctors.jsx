import React, { useEffect, useState } from 'react';
import Doctor from '../Doctor/Doctor';

const Doctors = () => {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            const res = await fetch("doctors-data.json");
            const data = await res.json()
            setDoctors(data);
            setLoading(false)
        }
        loadData()
    }, [])
    if (loading) {
        return (
            <div className='flex justify-center h-screen items-center'>
                <span className="loading loading-dots loading-xl"></span>
            </div>
        )
    }
    return (
        <div className='my-20 text-center'>
            <h1 className='text-4xl font-bold'>Our Best Doctors</h1>
            <p className='text-gray-500'>
                Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
            </p>
            <div className='flex justify-center'>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10'>
                    {
                        doctors.map(doctor => <Doctor key={doctor.id} doctor={doctor}></Doctor>)
                    }
                </div>
            </div>
        </div>
    );
};

export default Doctors;