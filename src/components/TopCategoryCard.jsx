import React from 'react'
import { useNavigate } from 'react-router'

const TopCategoryCard = ({ elem }) => {

  let navigate =   useNavigate()

  return (
    <div
      onClick={()=> navigate('/home/allproducts',{state:{category: elem.category }})}
      className="h-[250px] w-[200px]  rounded-md bg-center bg-cover bg-no-repeat flex items-end relative cursor-pointer "
      style={{ backgroundImage: `url(${elem.image})` }}>

        <div className="w-full text-xl text-gray-800 font-bold  absolute top-5 left-1/3">
            {elem.category}
        </div>

    </div>
  )
}

export default TopCategoryCard
