
import AxiosInstance from "../../../core/api/axiosInstance";

import type {
  CreateProductData,
  Product,
  UpdateProductData,
} from "../types/product.type";

type CreateProductResponse = {
  message: string;
  product: Product;
};

// Get All Products
export async function GetAllProducts(): Promise<Product[]> {
  const res = await AxiosInstance.get<Product[]>("/products");
  return res.data;
}

// Get Product By ID
export async function GetProductById(id: string): Promise<Product> {
  const res = await AxiosInstance.get<Product>(`/products/${id}`);
  return res.data;
}

// Create Product
export async function CreateProduct(
  data: CreateProductData
): Promise<Product> {
  const res = await AxiosInstance.post<CreateProductResponse>(
    "/products",
    data
  );

  return res.data.product;
}

// Update Product
export async function UpdateProduct(
  id: string,
  data: UpdateProductData
): Promise<Product> {
  const res = await AxiosInstance.patch<Product>(
    `/products/${id}`,
    data
  );

  return res.data;
}

// Delete Product
export async function DeleteProduct(id: string): Promise<void> {
  await AxiosInstance.delete(`/products/${id}`);
}
