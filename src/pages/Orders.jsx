import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import { removeFromOrder } from '../features/orderSlice';

const Orders = () => {

  const navigate = useNavigate()

  const orderedItem = useSelector((state) => state.order.orderedItem); 
  const dispatch = useDispatch();

  if (!orderedItem || orderedItem.length === 0) {
    return (
    <div className="w-full  flex justify-center mt-16">
         <div className="flex flex-col items-center">
          <p className="text-3xl font-semibold text-gray-600">You have not ordered any product yet!  </p>
          <button
          onClick={()=> navigate('/home')}
          className="mt-16 cursor-pointer bg-blue-400 px-6 py-2 rounded-md inline-flex hover:bg-blue-500">    Start Shopping 🙂 </button>
      </div>
    </div>
  )}

  return (
    <div className="p-5 flex flex-col gap-4">
          {orderedItem.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center border p-3 rounded"
            >
              <div className="flex items-center gap-4">
                <img src={item.image} alt={item.category} className="w-16 h-16 object-cover"/>
                <div>
                  <h3 className="font-semibold">{item.category}</h3>
                  <p>₹ {item.price}</p>
                  {item.quantity && <p>Quantity: {item.quantity}</p>}
                </div>
              </div>
              <button
                onClick={() => dispatch(removeFromOrder(item))}
                className="bg-red-500 text-white px-3 py-1 cursor-pointer rounded hover:bg-red-600"
              >
                Clear Cart
              </button>
            </div>
          ))}
        </div>
  )
}

export default Orders