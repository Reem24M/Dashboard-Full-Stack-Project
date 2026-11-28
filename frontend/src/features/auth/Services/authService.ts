import AxiosInstance from "../../../core/api/axiosInstance"

type Data={
    email:string,
    password:string
}
export const Login=async(data:Data)=>{
    const res=await AxiosInstance.post("/auth/login",data);
    return res.data;    
}