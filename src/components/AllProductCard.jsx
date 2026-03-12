import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {  useNavigate } from "react-router";
import {Heart} from 'lucide-react'
import { addToLike } from "../features/likeSlice";
import { toast } from "react-toastify";

const AllProductCard = ({ product }) => {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const likedItem = useSelector((state)=> state.like.likedItem);
  const isInLike = likedItem.find((item)=> item.id === product.id);  

  const handleLikeToAdd = ()=>{
    if(isInLike){
      toast.info('product already in like!❤️');
    }
    else{
      toast.success('Added to liked products ❤️');
      dispatch(addToLike(product))
    }
  }


  

  return (
    <div className="h-[400px] w-[350px] rounded-lg border shadow-md overflow-hidden hover:shadow-lg transition relative">

      <div
        onClick={handleLikeToAdd}
        className="absolute bg-gray-100 rounded-full p-2  top-4 right-4 cursor-pointer hover:bg-red-400">
        <Heart  />
      </div>


      <div className="h-[70%] w-full cursor-pointer">
        <img
        
          onClick={()=> navigate(`/home/allproducts/${product.id}`)}
          src={product.image}
          alt={product.category}
          className="h-full w-full object-cover"
        />
      </div>


      <div className="h-[30%] p-4 flex flex-col justify-between">
        <div>
          <h2 className="text-lg font-semibold capitalize">
            {product.category}
          </h2>
          <p className="text-gray-700 font-bold">₹ {product.price}</p>
        </div>


        <div className="flex gap-3">
          <button
          onClick={()=> navigate(`/home/allproducts/${product.id}`)}
          className="flex-1 cursor-pointer bg-gray-800 text-white py-2 rounded hover:bg-gray-900">
            Add to Cart
          </button>
          <button
          onClick={()=>{ navigate(`/home/allproducts/${product.id}`)}}
          className="flex-1 cursor-pointer bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default AllProductCard;
