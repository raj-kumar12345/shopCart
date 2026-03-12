import React from 'react'
import shopcart from '../assets/shopcart.png'

const HeroSection = () => {


  return (
    <div className='h-screen w-full bg-center bg-cover bg-no-repeat relative'
    style={{backgroundImage: `url(${shopcart})` }} >

            <h1 className='absolute top-1/5 left-1/12 text-[#2e6c93] text-7xl font-bold font-sans'>Shopping And <br /> Department Store.</h1>

            <p className='absolute top-1/2 left-1/12 text-2xl text-[#083856] font-semibold'> Shopping is a bit of a relaxing hobby for me, which <br /> is sometimes troubling for the bank balance.</p>
    </div>
  )
}

export default HeroSection  