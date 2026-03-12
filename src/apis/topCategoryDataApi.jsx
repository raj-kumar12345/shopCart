import { axiosInstance } from "../config/axiosInstance";

export const fetchTopData = async ()=>{
        try {
            let res = await axiosInstance.get('/topCategoryData');
            if(res){
                return res.data;
            }
        } catch (error) {
            console.log(error);
        }
    }