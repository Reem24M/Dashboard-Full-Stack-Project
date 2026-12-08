
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  Plus,
  Package,
  Boxes,
  AlertTriangle,
  DollarSign,
  Pencil,
  Trash2,
  X,
  RefreshCw,
  ShoppingBag,
} from "lucide-react";

import { useProducts } from "../hooks/useProducts";
import { useDeleteProduct } from "../hooks/useDeleteProduct";
import type { Product } from "../types/product.type";
import { Link } from "react-router-dom";

export default function Products() {
  const { data: products = [], isLoading, isError, error, refetch, isFetching } =
    useProducts();

  const deleteMutation = useDeleteProduct();

  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Search products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const searchValue = search.toLowerCase();

      return (
        product.name.toLowerCase().includes(searchValue) ||
        product.category.toLowerCase().includes(searchValue)
      );
    });
  }, [products, search]);

  // Dashboard statistics
  const totalProducts = products.length;

  const totalStock = products.reduce(
    (total, product) => total + product.stock,
    0
  );

  const lowStock = products.filter(
    (product) => product.stock > 0 && product.stock <= 5
  ).length;

  const totalValue = products.reduce(
    (total, product) => total + product.price * product.stock,
    0
  );

  // Delete product
  const handleDelete = () => {
    if (!selectedProduct) return;

    deleteMutation.mutate(selectedProduct._id, {
      onSuccess: () => {
        setSelectedProduct(null);
      },
    });
  };

  const stats = [
    {
      title: "Total Products",
      value: totalProducts,
      icon: Package,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Total Stock",
      value: totalStock,
      icon: Boxes,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Low Stock",
      value: lowStock,
      icon: AlertTriangle,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Inventory Value",
      value: `$${totalValue.toLocaleString()}`,
      icon: DollarSign,
      color: "bg-purple-50 text-purple-600",
    },
  ];

  // Loading state
  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-emerald-100 border-t-[#15C37E]" />
          <p className="text-sm font-medium text-gray-500">
            Loading products...
          </p>
        </div>
      </div>
    );
  }

  // Error state
  if (isError) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <AlertTriangle size={40} className="text-red-500" />
        <p className="font-semibold text-gray-700">
          {error.message || "Something went wrong"}
        </p>
        <button
          onClick={() => refetch()}
          className="rounded-xl bg-[#15C37E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-600"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-7 pb-10">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
      >
        <div>
          <p className="mb-1 text-sm font-medium text-[#15C37E]">
            Inventory Management
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-gray-800">
            Products
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage and monitor all your store products.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => refetch()}
            disabled={isFetching}
            className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-600 shadow-sm transition hover:border-emerald-200 hover:text-[#15C37E] disabled:opacity-50"
          >
            <RefreshCw
              size={17}
              className={isFetching ? "animate-spin" : ""}
            />
            Refresh
          </button>

          <button
            type="button"
            // disabled

            title="Add product form will be connected next"
            className="flex cursor-not-allowed items-center gap-2 rounded-xl bg-[#15C37E] px-5 py-3 text-sm font-semibold text-white opacity-70 shadow-lg shadow-emerald-100"
          >
            <Link to="/products/new">
              <Plus size={18} />
              Add Product
            </Link>
          </button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              whileHover={{ y: -5 }}
              className="rounded-2xl border border-emerald-50 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    {stat.title}
                  </p>
                  <h2 className="mt-3 text-2xl font-bold text-gray-800">
                    {stat.value}
                  </h2>
                </div>

                <div className={`rounded-2xl p-3 ${stat.color}`}>
                  <Icon size={23} />
                </div>
              </div>

              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-gray-100">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "70%" }}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.7 }}
                  className="h-full rounded-full bg-[#15C37E]"
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Products Table */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
      >
        {/* Table Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-gray-800">
              All Products
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {filteredProducts.length} products found
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#15C37E] focus:bg-white focus:ring-4 focus:ring-emerald-50"
            />
          </div>
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-5 py-20 text-center">
            <div className="mb-4 rounded-2xl bg-emerald-50 p-5 text-[#15C37E]">
              <ShoppingBag size={35} />
            </div>

            <h3 className="text-lg font-bold text-gray-800">
              {search ? "No matching products" : "No products yet"}
            </h3>

            <p className="mt-2 max-w-sm text-sm text-gray-500">
              {search
                ? "Try searching with another product name or category."
                : "Your products will appear here once you add them to your store."}
            </p>
          </div>
        ) : (
          <>
            {/* Responsive Table */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">
                <thead>
                  <tr className="bg-emerald-50/60 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    <th className="px-6 py-4">Product</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Price</th>
                    <th className="px-6 py-4">Stock</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-center">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  <AnimatePresence mode="popLayout">
                    {filteredProducts.map((product, index) => (
                      <motion.tr
                        layout
                        key={product._id}
                        initial={{ opacity: 0, x: -15 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ delay: index * 0.04 }}
                        className="group transition-colors hover:bg-emerald-50/30"
                      >
                        {/* Product */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-emerald-50">
                              {product.images?.[0] ? (
                                <img
                                  src={product.images[0]}
                                  alt={product.name}
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                <Package
                                  size={22}
                                  className="text-[#15C37E]"
                                />
                              )}
                            </div>

                            <div>
                              <p className="font-semibold text-gray-800">
                                {product.name}
                              </p>
                              <p className="mt-1 text-xs text-gray-400">
                                ID: {product._id.slice(-6)}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Category */}
                        <td className="px-6 py-4">
                          <span className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600">
                            {product.category}
                          </span>
                        </td>

                        {/* Price */}
                        <td className="px-6 py-4">
                          <span className="font-semibold text-gray-800">
                            ${product.price.toLocaleString()}
                          </span>
                        </td>

                        {/* Stock */}
                        <td className="px-6 py-4">
                          <span className="font-medium text-gray-700">
                            {product.stock}
                          </span>
                          <span className="ml-1 text-xs text-gray-400">
                            units
                          </span>
                        </td>

                        {/* Status */}
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${!product.isActive
                                ? "bg-gray-100 text-gray-500"
                                : product.stock === 0
                                  ? "bg-red-50 text-red-600"
                                  : product.stock <= 5
                                    ? "bg-amber-50 text-amber-600"
                                    : "bg-emerald-50 text-emerald-600"
                              }`}
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-current" />
                            {!product.isActive
                              ? "Inactive"
                              : product.stock === 0
                                ? "Out of stock"
                                : product.stock <= 5
                                  ? "Low stock"
                                  : "In stock"}
                          </span>
                        </td>

                        {/* Actions */}
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              type="button"
                              title="Edit will be connected next"
                              className="rounded-lg p-2 text-emerald-500 opacity-100 bg-emerald-100"
                            >
                              <Link to={`/product/${product._id}`}>
                                <Pencil size={17} />
                              </Link>
                            </button>

                            <button
                              type="button"
                              onClick={() => setSelectedProduct(product)}
                              className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
                              title="Delete product"
                            >
                              <Trash2 size={17} />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>

            {/* Footer */}
            <div className="flex flex-col justify-between gap-2 border-t border-gray-100 px-6 py-4 text-xs text-gray-400 sm:flex-row sm:items-center">
              <p>
                Showing {filteredProducts.length} of {totalProducts} products
              </p>
              <p>GreenStore Inventory Management</p>
            </div>
          </>
        )}
      </motion.div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
            onClick={() => {
              if (!deleteMutation.isPending) setSelectedProduct(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="rounded-2xl bg-red-50 p-3 text-red-500">
                  <Trash2 size={25} />
                </div>

                <button
                  type="button"
                  disabled={deleteMutation.isPending}
                  onClick={() => setSelectedProduct(null)}
                  className="rounded-xl p-2 text-gray-400 transition hover:bg-gray-100"
                >
                  <X size={20} />
                </button>
              </div>

              <h2 className="text-xl font-bold text-gray-800">
                Delete Product?
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Are you sure you want to delete{" "}
                <span className="font-semibold text-gray-800">
                  {selectedProduct.name}
                </span>
                ? This action cannot be undone.
              </p>

              {deleteMutation.isError && (
                <p className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-600">
                  {deleteMutation.error.message}
                </p>
              )}

              <div className="mt-7 flex gap-3">
                <button
                  type="button"
                  disabled={deleteMutation.isPending}
                  onClick={() => setSelectedProduct(null)}
                  className="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  disabled={deleteMutation.isPending}
                  onClick={handleDelete}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {deleteMutation.isPending ? (
                    <>
                      <RefreshCw size={16} className="animate-spin" />
                      Deleting...
                    </>
                  ) : (
                    <>
                      <Trash2 size={16} />
                      Delete
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
