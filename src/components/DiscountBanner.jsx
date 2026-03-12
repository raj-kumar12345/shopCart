import React from 'react'
import { Phone } from "lucide-react";
import { ChevronDown } from "lucide-react";





const DiscountBanner = () => {


  return (
    <div className='w-full h-9 bg-[#003d29] flex justify-around items-center'>
        <p className='text-white flex space-x-2 items-center font-semibold'><Phone size={15} /> <span className='text-xs font-sans'>+001234567890</span></p>
        <p className='text-white text-xs font-sans font-semibold'>Get 50% Off on Selected Items  &nbsp; &nbsp; &nbsp;  | &nbsp;&nbsp;&nbsp; &nbsp;     Shop Now</p>

        <div className='flex text-white space-x-9'>
            <p className='flex items-center space-x-1 cursor-pointer font-semibold'><span className='text-xs'>Eng</span> <ChevronDown size={18} /></p>
            <p className='flex items-center space-x-1 cursor-pointer font-semibold'><span className='text-xs'>Location</span> <ChevronDown size={18} /></p>
        </div>
    </div>
  )
}

export default DiscountBanner