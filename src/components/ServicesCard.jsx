import React from 'react'

const ServicesCard = ({ item}) => {


  return (
    <div className="h-[550px] w-[440px]  rounded-2xl overflow-hidden shadow-lg ">
      <div className="h-[40%] relative flex flex-col bg-gray-100 ">
        <h1 className=" text-gray-700 text-3xl  font-bold absolute top-7 left-5 ">{item.description1}</h1>
        <p className="text-xl text-gray-600 absolute top-1/2 left-1/9">{item.description2}</p>
      </div>

      <div
        className="h-[60%] bg-center bg-cover transition-transform duration-500 ease-in-out hover:scale-110"
        style={{ backgroundImage: `url(${item.image})` }}
      ></div>
    </div>
  )
}

export default ServicesCard
