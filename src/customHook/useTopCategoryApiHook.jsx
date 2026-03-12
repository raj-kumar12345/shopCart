import { useQuery } from "@tanstack/react-query"
import {fetchTopData} from '../apis/topCategoryDataApi'

export const useTopCategoryApiHook = ()=>{

    return useQuery({
        queryKey : ['fetchTopData'],
        queryFn: fetchTopData,
        staleTime:Infinity
    })
}