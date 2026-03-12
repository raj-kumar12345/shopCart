import { Heart, Star } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { addToLike } from '../features/likeSlice'
import { toast } from 'react-toastify'
import { addToCart } from '../features/cartSlice'
import { addToOrder } from '../features/orderSlice'

const DicountGetUpTO70PercentCard = ({product}) => {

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
    <div className="h-[460px] w-[400px]  flex px-9  flex-col rounded-2xl relative ">
      <div className="h-[300px] w-[395px] rounded-lg bg-gray-100 flex justify-center items-center  overflow-hidden px-10 mb-3 mt-2 ">
        <img
          className= "object-contain cursor-pointer transition-transform duration-300 ease-in-out hover:scale-110"
          src={product.image}
          alt=""
        />

        <div
        onClick={handleLikeToAdd}
        className="absolute top-5 right-1 p-2 bg-white rounded-full cursor-pointer hover:bg-red-200">
          <Heart size={22} />
        </div>

      </div>
      <div className="space-y-2 ">
        <div className="flex justify-between  text-gray-800">
          <p className="font-semibold text-xl font-sans">{product.description}</p>
          <p>
            <sup className="font-bold text-base font-sans">$</sup>
            <span className="font-bold text-xl">
              {product.price}. <sup className="font-semibold">00</sup>
            </span>
          </p>
        </div>
        <div className=" space-y-1">
          <div className="flex space-y-3 flex-col">
            <p className="text-sm font-normal text-gray-700">
              {product.description}
            </p>
            <div className="flex space-x-2">
    
              <p>{product.rating}</p> <Star className='text-green-600 fill-green-600' />  
            </div>
          </div>
          <div className="flex justify-between">
            <button
            onClick={()=> {dispatch(addToCart(product)),toast.success("Added to Cart! 🛒")}}
            className="px-5 py-2 border border-gray-500 rounded-4xl cursor-pointer transition-all duration-500 hover:bg-blue-600 hover:border-none hover:text-white  ">
              Add to cart{" "}
            </button>
            <button
            onClick={()=>{ toast.success("Successfully Ordered!🎉"),dispatch(addToOrder(product))}}
            className="px-5 py-2 border border-gray-500 rounded-4xl cursor-pointer transition-all duration-500 hover:bg-green-700 hover:border-none hover:text-white  ">
              Buy now{" "}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DicountGetUpTO70PercentCard