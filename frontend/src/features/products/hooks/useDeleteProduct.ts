import { useMutation, useQueryClient } from "@tanstack/react-query"
import { DeleteProduct } from "../services/product.service"


export const useDeleteProduct = (id: string) => {
    const query = useQueryClient()
    return useMutation({
        mutationFn: () => DeleteProduct(id),
        onSuccess: () => {
            query.invalidateQueries({
                queryKey: ["product"]
            })
        },
        onError: (error) => {
            console.log(error)
        }
    })
}