import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../features/userSlice";

const User = () => {
  const userDetails = useSelector((state) => state.user.users?.[0]);

  const dispatch = useDispatch()

  const likedItem = useSelector((state)=> state.like.likedItem);
  const buyItem = useSelector((state)=> state.order.orderedItem);  
  const CartItem = useSelector((state)=> state.cart.cartsItem);

  if (!userDetails) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">No user data available</p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center mt-16 px-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow p-6">

        <h1 className="text-2xl font-semibold text-gray-800 mb-4">
          User Details
        </h1>

        <div className="space-y-3 text-sm mb-4">
          <div className="flex justify-between">
            <span className="text-gray-500">Name</span>
            <span className="font-medium">{userDetails.name}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Email</span>
            <span className="font-medium">{userDetails.email}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Password</span>
            <span className="font-medium">••••••••</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Account</span>
            <span className="text-green-600 font-medium">Active</span>
          </div>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-3 gap-4 text-center text-sm mb-5">
          <div className="bg-gray-100 rounded p-2">
            <p className="font-semibold">{CartItem?.length}</p>
            <p className="text-gray-500">Cart</p>
          </div>

          <div className="bg-gray-100 rounded p-2">
            <p className="font-semibold">{likedItem.length}</p>
            <p className="text-gray-500">Liked</p>
          </div>

          <div className="bg-gray-100 rounded p-2">
            <p className="font-semibold">{buyItem.length}</p>
            <p className="text-gray-500">Bought</p>
          </div>
        </div>

        <button
          onClick={()=> dispatch(logoutUser())}
          className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded font-medium transition cursor-pointer "
        >
          Logout
        </button>

      </div>
    </div>
  );
};

export default User;
