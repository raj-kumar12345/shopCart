import { ChevronDown, ShoppingCart, User, Search, Heart, Package } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router";

const Navbar = () => {
  let navigate = useNavigate();

  return (
    <div className="h-19 w-full bg-white   flex justify-around items-center itece px-10">
      <div
        onClick={() => navigate("/home")}
        className="h-full flex items-center cursor-pointer"
      >
        <img
          className="w-20 h-full"
          src="https://i.pinimg.com/736x/28/16/3f/28163ff7938a2a44d6968addb5ba9c0f.jpg"
          alt=""
        />
        <p className="text-3xl font-bold font-sans text-[#085280d8]">
          Shopcart
        </p>
      </div>
      <div className="flex  items-center space-x-11">
        <p className="flex items-center cursor-pointer font-medium text-lg space-x-1 ">
          <span className="text-gray-800 font-sans">Category</span>{" "}
          <ChevronDown className="text-gray-800" size={20} />
        </p>
        <p className="cursor-pointer text-lg font-medium text-gray-800 font-sans ">
          Deals
        </p>
        <p className="cursor-pointer text-lg font-medium text-gray-800 font-sans">
          What's New
        </p>
        <p className="cursor-pointer text-lg font-medium text-gray-800 font-sans">
          Delivery
        </p>
      </div>
      <div className="relative">
        <input
          placeholder="search products..."
          className="border px-12 py-1.5 rounded-4xl flex justify-end border-gray-500 outline-none "
          type="text"
        />

        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-900"
          size={18}
        />
      </div>
      <div className="flex items-center space-x-8"> 
        <div
        title="Liked Products"
        onClick={() => navigate("/home/like")} className="cursor-pointer ">
          <Heart size={25} />
        </div>
        <div
        title="User Account"
        onClick={() => navigate("/home/user")} className="cursor-pointer">
          <p className="flex space-x-1 ">
            <User size={26} />{" "}
            <span className="font-sans text-gray-800 font-medium text-md">
              Account
            </span>
          </p>
        </div>
        <div
        title="User Account"
        onClick={() => navigate("/home/orders")} className="cursor-pointer">
          <p className="flex space-x-1 ">
            <Package size={26} />{" "}
            <span className="font-sans text-gray-800 font-medium text-md">
              Ordered
            </span>
          </p>
        </div>
        <div
        title="Cart Products"
        onClick={() => navigate("/home/cart")} className="cursor-pointer">
          <p className="flex space-x-1">
            {" "}
            <ShoppingCart size={24} />
            <span className="font-sans text-gray-800 font-medium text-md">
              Cart
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
