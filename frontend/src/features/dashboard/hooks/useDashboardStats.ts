import { useQuery } from "@tanstack/react-query"
import { DashboardServices } from "../services/dashboardservice"
export const useDashboardStats =()=>{
  return useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: DashboardServices,
    staleTime: 60 * 1000,
  })
}
