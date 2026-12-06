import { useQuery } from "@tanstack/react-query"
import { GetProductById } from "../services/product.service"


export const useProductById = (id: string) => {
    return useQuery({
        queryKey: ["product", id],
        queryFn: () => GetProductById(id),
        enabled: Boolean(id),
    })
}