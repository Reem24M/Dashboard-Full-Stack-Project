import { useMutation, useQueryClient } from "@tanstack/react-query"
import { UpdateProduct } from "../services/product.service"
import type { UpdateProductData } from "../types/product.type"


export const useUpdateProduct=(id:string,data:UpdateProductData)=>{
    const queryClient=useQueryClient()
    return useMutation({
        mutationFn:()=>UpdateProduct(id,data),
        onSuccess:()=>{
            queryClient.invalidateQueries({
                queryKey:["product"]
            })

        },
        onError:(error)=>{
            console.log(error)
        }
    })
}