import { useMutation, useQueryClient } from "@tanstack/react-query";
import { UpdateProduct } from "../services/product.service";
import type { UpdateProductData } from "../types/product.type";

type UpdateProductVariables = {
    id: string;
    data: UpdateProductData;
};

export const useUpdateProduct = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }: UpdateProductVariables) =>
            UpdateProduct(id, data),

        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({
                queryKey: ["products"],
            });

            queryClient.invalidateQueries({
                queryKey: ["product", variables.id],
            });
        },

        onError: (error) => {
            console.log(error);
        },
    });
};