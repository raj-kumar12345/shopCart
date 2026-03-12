import axios from 'axios';
import React, { useEffect, useState } from 'react'
import DicountGetUpTO70PercentCard from './DicountGetUpTO70PercentCard';

const DicountGetUpTO70PercentSection = () => {


  const [productData, setProductData] = useState([]);

  const fetchProduct = async() =>{
    try {
      let res = await axios.get('http://localhost:5000/DicountGetUpTO70PercentData')
      if(res){
        setProductData(res.data)
      }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(()=>{
    fetchProduct()
  },[])



  return (
    <div className='w-full    px-15 flex flex-col py-15  '>

        <div className='flex justify-between'>
          <div>
            <h1 className="pl-20 mb-10 text-2xl font-sans font-bold flex items-center gap-2"> Best Deals for you!{" "}
            <span className="bg-red-600 text-white text-[10px] uppercase font-bold px-2 py-1 rounded"> 50% off </span> </h1>
          </div>
          {/* <div className='pr-25'>
            <p className='text-xl px-2 py-1 bg-red-500 rounded'>End : 30:00</p>
          </div> */}
        </div>
        <div className='flex items-center justify-center flex-wrap space-x-15 '>
            {
                productData.map((product)=>{
                  
                  return <DicountGetUpTO70PercentCard key={product.id} product={product} />
                })
            }
        </div>
    </div>
  )
}

export default DicountGetUpTO70PercentSection