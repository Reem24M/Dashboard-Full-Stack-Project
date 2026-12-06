
import { motion } from "framer-motion";
import {
  Package,
  Users,
  ShoppingCart,
  DollarSign,
  TrendingUp,
  ArrowUpRight,
  Leaf,
  RefreshCw,
} from "lucide-react";

import { useDashboardStats } from "../hooks/useDashboardStats";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function Dashboard() {
  const { data, isLoading, isError, error, refetch, isFetching } =
    useDashboardStats();

  const stats = [
    {
      title: "Total Products",
      value: data?.totalProducts,
      icon: Package,
      color: "bg-emerald-50 text-emerald-600",
      description: "Products in your store",
    },
    {
      title: "Total Customers",
      value: data?.totalUsers,
      icon: Users,
      color: "bg-blue-50 text-blue-600",
      description: "Registered customers",
    },
    {
      title: "Total Orders",
      value: data?.totalOrders,
      icon: ShoppingCart,
      color: "bg-orange-50 text-orange-600",
      description: "Orders received",
    },
    {
      title: "Total Revenue",
      value: data?.totalRevenue,
      icon: DollarSign,
      color: "bg-purple-50 text-purple-600",
      description: "Total store revenue",
    },
  ];

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <RefreshCw className="mx-auto mb-3 animate-spin text-[#15C37E]" size={32} />
          <p className="text-sm text-gray-500">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <p className="text-red-500">{error.message}</p>
        <button
          onClick={() => refetch()}
          className="rounded-xl bg-[#15C37E] px-5 py-2 text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Header */}
      <motion.div
        variants={cardVariants}
        className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
      >
        <div>
          <div className="mb-2 flex items-center gap-2">
            <Leaf size={18} className="text-[#15C37E]" />
            <span className="text-sm font-medium text-[#15C37E]">
              GreenStore Overview
            </span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-gray-800">
            Dashboard
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            Welcome back! Here's what's happening with your store.
          </p>
        </div>

        <button
          onClick={() => refetch()}
          disabled={isFetching}
          className="flex items-center justify-center gap-2 rounded-xl border border-[#E5EDE8] bg-white px-4 py-3 text-sm font-medium text-gray-600 shadow-sm transition hover:border-[#15C37E] hover:text-[#15C37E] disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={isFetching ? "animate-spin" : ""}
          />
          Refresh Data
        </button>
      </motion.div>

      {/* Welcome Banner */}
      <motion.div
        variants={cardVariants}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0FA66A] to-[#15C37E] p-7 text-white shadow-lg shadow-green-100 md:p-9"
      >
        <div className="relative z-10 max-w-lg">
          <p className="mb-2 text-sm font-medium text-green-100">
            Your store at a glance
          </p>

          <h2 className="text-2xl font-bold md:text-3xl">
            Grow your business with GreenStore.
          </h2>

          <p className="mt-3 text-sm leading-6 text-green-50">
            Manage your products, track orders and monitor your store
            performance all in one place.
          </p>
        </div>

        <Leaf
          size={180}
          className="absolute -right-5 -top-8 rotate-12 text-white/10"
        />
        <Leaf
          size={100}
          className="absolute bottom-[-35px] right-32 -rotate-45 text-white/10"
        />
      </motion.div>

      {/* Statistics */}
      <div>
        <motion.div variants={cardVariants} className="mb-5">
          <h2 className="text-lg font-bold text-gray-800">
            Store Statistics
          </h2>
          <p className="mt-1 text-sm text-gray-400">
            A quick look at your store performance
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4"
        >
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.title}
                variants={cardVariants}
                whileHover={{ y: -6, scale: 1.02 }}
                className="group rounded-2xl border border-[#E5EDE8] bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-green-100/60"
              >
                <div className="flex items-center justify-between">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}>
                    <Icon size={23} />
                  </div>

                  <div className="rounded-lg bg-[#E6F8F0] p-2 text-[#15C37E]">
                    <ArrowUpRight size={18} />
                  </div>
                </div>

                <p className="mt-5 text-sm font-medium text-gray-400">
                  {stat.title}
                </p>

                <h3 className="mt-2 text-3xl font-bold tracking-tight text-gray-800">
                  {stat.title === "Total Revenue"
                    ? `$${Number(stat.value ?? 0).toLocaleString()}`
                    : Number(stat.value ?? 0).toLocaleString()}
                </h3>

                <p className="mt-2 text-xs text-gray-400">
                  {stat.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Bottom Section */}
      <motion.div
        variants={cardVariants}
        className="grid grid-cols-1 gap-5 lg:grid-cols-2"
      >
        <div className="rounded-2xl border border-[#E5EDE8] bg-white p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6F8F0] text-[#15C37E]">
              <TrendingUp size={22} />
            </div>

            <div>
              <h3 className="font-bold text-gray-800">
                Store Performance
              </h3>
              <p className="text-xs text-gray-400">
                Your current store overview
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Products</span>
              <span className="font-semibold text-gray-700">
                {data?.totalProducts ?? 0}
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-gray-100">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: data?.totalProducts ? "100%" : "0%" }}
                transition={{ duration: 1 }}
                className="h-full rounded-full bg-[#15C37E]"
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Orders</span>
              <span className="font-semibold text-gray-700">
                {data?.totalOrders ?? 0}
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-gray-100">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: data?.totalOrders ? "100%" : "0%" }}
                transition={{ duration: 1, delay: 0.2 }}
                className="h-full rounded-full bg-blue-500"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[#E5EDE8] bg-white p-6">
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
              <ShoppingCart size={22} />
            </div>

            <h3 className="mt-4 font-bold text-gray-800">
              Orders Overview
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-400">
              Keep track of your store orders and stay updated with
              your business activity.
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between rounded-xl bg-[#F5FBF7] p-4">
            <div>
              <p className="text-xs text-gray-400">Total Orders</p>
              <p className="mt-1 text-2xl font-bold text-[#15C37E]">
                {data?.totalOrders ?? 0}
              </p>
            </div>

            <ShoppingCart size={30} className="text-[#15C37E]/40" />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
