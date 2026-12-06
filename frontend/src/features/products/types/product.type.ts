
export type Product = {
  _id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  images: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type CreateProductData = {
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  images: string[];
  isActive?: boolean;
};

export type UpdateProductData = Partial<CreateProductData>;
