import React from 'react';
import { useParams } from 'react-router';
import db from "../data/db.json";
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { addToOrder } from '../features/orderSlice';
import { addToCart } from '../features/cartSlice';

const ProductDetails = () => {
  const dispatch = useDispatch();
  const { id } = useParams();

  const product = db.AlltopCategoryData.find( (product) => product.id === parseInt(id) );
  if (!product) return <p>Product not found!</p>;

  
  const cartsItem = useSelector((state) => state.cart.cartsItem);
  const isInCart = cartsItem.find((item) => item.id === product.id);

  const handleAddToCart = () => {
    if (isInCart) {
      toast.info("Product already in Cart! 🛒");
    } else {
      dispatch(addToCart(product));
      toast.success("Added to Cart! 🛒");
    }
  };

  const ordersItem = useSelector((state) => state.order.orderedItem || []);
  const isInOrder = ordersItem.find((item) => item.id === product.id);


  const handleAddToBuy = () => {
    if (isInOrder) {
      toast.info("Product already in Buy! 🎉");
    } else {
      dispatch(addToOrder(product));
      toast.success("Added to Buy! 🎉");
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">{product.category}</h1>
      <img
        src={product.image}
        alt={product.category}
        className="w-full h-[400px] object-cover rounded-md mb-4"
      />
      <p className="text-green-600 font-bold text-xl mb-4">₹ {product.price}</p>
      <button
        onClick={handleAddToCart}
        className="px-4 py-2 cursor-pointer bg-black text-white rounded-md mr-2 hover:bg-gray-800"
      >
        Add to Cart
      </button>
      <button
        onClick={handleAddToBuy}
        className="px-4 py-2 cursor-pointer bg-green-600 text-white rounded-md hover:bg-green-700"
      >
        Buy Now
      </button>
    </div>
  );
};

export default ProductDetails;
