import { axiosInstance } from "../config/axiosInstance";

export const fetchProduct = async ()=>{
    try {
      let res = await axiosInstance.get('/AlltopCategoryData')
      if(res){
        return res.data;
      }
    } catch (error) {
      console.log(error);
    }
  }