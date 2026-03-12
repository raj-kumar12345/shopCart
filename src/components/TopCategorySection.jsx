import TopCategoryCard from './TopCategoryCard';
import { useTopCategoryApiHook } from '../customHook/useTopCategoryApiHook';

const TopCategorySection = () => {


    

    const {data,isPending } = useTopCategoryApiHook()

    if(isPending){
        return (
            <div className="flex justify-center items-center h-[200px]">
                <div className="w-[50px] h-[50px] border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin"></div>
            </div>
        );
    }





  return (
    <div className='w-full  px-15 flex flex-col py-15  '>

        <h1 className='pl-20 mb-10 text-2xl font-sans font-bold'>Shop Our Top Categories</h1>
        <div className='flex items-center justify-center flex-wrap space-x-15 '>
            {
                data?.map((elem)=>{

                    return <TopCategoryCard key={elem.id} elem={elem} />
                })
            }
        </div>
    </div>
  )
}

export default TopCategorySection



