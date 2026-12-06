import { useMutation, useQueryClient } from "@tanstack/react-query";
import { DeleteProduct } from "../services/product.service";

export const useDeleteProduct = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: DeleteProduct,

        onSuccess: (_, id) => {
            queryClient.invalidateQueries({
                queryKey: ["products"],
            });

            queryClient.invalidateQueries({
                queryKey: ["product", id],
            });
        },

        onError: (error) => {
            console.log(error);
        },
    });
};