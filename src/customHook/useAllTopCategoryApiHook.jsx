import { useQuery } from "@tanstack/react-query";
import {fetchProduct} from '../apis/allTopCategoryDataApi'

export const useAllTopCategoryApiHook = ()=>{

    return useQuery({
    queryKey: ["productData"],
    queryFn: fetchProduct,
    staleTime: Infinity
  })
}