
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Package,
  ImagePlus,
  Save,
  X,
} from "lucide-react";

import { useCreateProduct } from "../hooks/useCreateProduct";
import type { CreateProductData } from "../types/product.type";

export default function AddProduct() {
  const navigate = useNavigate();
  const createProduct = useCreateProduct();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    image: "",
    isActive: true,
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const productData: CreateProductData = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      price: Number(formData.price),
      stock: Number(formData.stock),
      category: formData.category,
      images: formData.image.trim() ? [formData.image.trim()] : [],
      isActive: formData.isActive,
    };

    createProduct.mutate(productData, {
      onSuccess: () => {
        navigate("/products");
      },
    });
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-[#15C37E] focus:bg-white focus:ring-4 focus:ring-emerald-50";

  const labelClass = "mb-2 block text-sm font-semibold text-gray-700";

  return (
    <div className="mx-auto max-w-5xl space-y-7 pb-10">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <button
            type="button"
            onClick={() => navigate("/products")}
            className="mb-4 flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#15C37E]"
          >
            <ArrowLeft size={17} />
            Back to Products
          </button>

          <p className="text-sm font-medium text-[#15C37E]">
            Inventory Management
          </p>

          <h1 className="mt-1 text-3xl font-bold text-gray-800">
            Add New Product
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Add a new product to your GreenStore inventory.
          </p>
        </div>

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-[#15C37E]">
          <Package size={28} />
        </div>
      </motion.div>

      {/* Form */}
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="space-y-6"
      >
        {/* Basic Information */}
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-800">
              Basic Information
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Enter the main details of your product.
            </p>
          </div>

          <div className="grid gap-5">
            <div>
              <label className={labelClass}>Product Name *</label>
              <input
                required
                minLength={2}
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Organic Green Tea"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Description *</label>
              <textarea
                required
                minLength={5}
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your product..."
                rows={4}
                className={`${inputClass} resize-none`}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Category *</label>
                <select
                  required
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select category</option>
                  <option value="Beverages">Beverages</option>
                  <option value="Organic Food">Organic Food</option>
                  <option value="Skincare">Skincare</option>
                  <option value="Personal Care">Personal Care</option>
                  <option value="Dairy Alternatives">
                    Dairy Alternatives
                  </option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Product Status</label>
                <label className="flex h-12 cursor-pointer items-center gap-3 rounded-xl border border-gray-200 px-4">
                  <input
                    type="checkbox"
                    name="isActive"
                    checked={formData.isActive}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        isActive: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 accent-[#15C37E]"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Active Product
                  </span>
                </label>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing and Inventory */}
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-800">
              Pricing & Inventory
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Set the product price and available quantity.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Price *</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-400">
                  $
                </span>
                <input
                  required
                  type="number"
                  min="0"
                  step="0.01"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="0.00"
                  className={`${inputClass} pl-9`}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Stock Quantity *</label>
              <input
                required
                type="number"
                min="0"
                step="1"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                placeholder="e.g. 25"
                className={inputClass}
              />
            </div>
          </div>
        </section>

        {/* Product Image */}
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-800">
              Product Image
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Add an image URL for your product.
            </p>
          </div>

          <div>
            <label className={labelClass}>Image URL</label>
            <div className="relative">
              <ImagePlus
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="https://example.com/product-image.jpg"
                className={`${inputClass} pl-11`}
              />
            </div>

            {formData.image && (
              <div className="relative mt-4 w-fit">
                <img
                  src={formData.image}
                  alt="Product preview"
                  className="h-36 w-36 rounded-xl border border-gray-100 object-cover"
                />

                <button
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({ ...prev, image: "" }))
                  }
                  className="absolute -right-2 -top-2 rounded-full bg-red-500 p-1.5 text-white shadow"
                >
                  <X size={14} />
                </button>
              </div>
            )}
          </div>
        </section>

        {/* API Error */}
        {createProduct.isError && (
          <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-600">
            {createProduct.error.message || "Failed to create product."}
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => navigate("/products")}
            className="rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={createProduct.isPending}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#15C37E] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-100 transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {createProduct.isPending ? (
              "Adding Product..."
            ) : (
              <>
                <Save size={18} />
                Save Product
              </>
            )}
          </button>
        </div>
      </motion.form>
    </div>
  );
}
