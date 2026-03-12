import AllProductCard from '../components/AllProductCard';
import { useLocation } from 'react-router';
import { useAllTopCategoryApiHook } from '../customHook/useAllTopCategoryApiHook';

const AllProduct = () => {

  const {data = [],isPending} = useAllTopCategoryApiHook()

  if(isPending){
        return (
            <div className="flex justify-center items-center h-[200px]">
                <div className="w-[50px] h-[50px] border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin"></div>
            </div>
        );
    }

  const {state} = useLocation()
  const selectedCategory = state?.category;
  

    const filteredProducts = selectedCategory ? data.filter((product)=> product.category === selectedCategory) : data;
    
  return (
  <>  
    <div className='h-screen w-full px-8 my-5 flex flex-wrap gap-5 justify-center'>
      {
        filteredProducts?.map((product)=>{
          return <AllProductCard key={product.id} product={product} />
        })
      }
    </div>
  </>  
  )
}

export default AllProduct