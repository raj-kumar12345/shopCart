import axios from 'axios';
import React, { useEffect, useState } from 'react'
import ServicesCard from './ServicesCard';

const ServicesSection = () => {

    const [serviceData, setServiceData] = useState([]);

    const fetchServicesData = async()=>{
        try {
            const res = await axios.get('http://localhost:5000/Services');
            if(res){
                setServiceData(res.data)
            }
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(()=>{
        fetchServicesData()
    },[])



  return (
    <div className="flex flex-col  mt-15 space-y-9     ">
        <div>
            <h1 className='ml-32 font-bold text-3xl font-sans'>Services To Help You Shop</h1>
        </div>
        <div className='flex space-x-8 justify-center'>
            {
                serviceData.map((item)=>{
                    return <ServicesCard key={item.id} item={item} />
                })
            }
        </div>
    </div>
  )
}

export default ServicesSection