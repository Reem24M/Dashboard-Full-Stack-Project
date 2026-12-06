import AxiosInstance from "../../../core/api/axiosInstance";

export type DashboardStats = {
  totalProducts: number;
  totalUsers: number;
  totalOrders: number;
  totalRevenue: number;
};


export const DashboardServices=async()=>{
        const res=await AxiosInstance.get<DashboardStats>("/dashboard/stats")

        return res.data
}