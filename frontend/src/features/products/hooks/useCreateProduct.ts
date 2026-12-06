import { useQueryClient, useMutation } from "@tanstack/react-query"
import { CreateProduct } from "../services/product.service"

export const useCreateProduct = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: CreateProduct,
        
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["products"],
            });
        },
        onError: (error) => {
            console.log(error);
        },
    })
}
