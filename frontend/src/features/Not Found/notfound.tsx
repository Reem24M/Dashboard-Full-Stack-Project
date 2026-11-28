
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Leaf, Home } from "lucide-react";

function NotFoundPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F5F8F6] px-6">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#15C37E]/10 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#F28C28]/10 blur-3xl" />

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 flex w-full max-w-xl flex-col items-center text-center"
      >

        {/* Animated Illustration */}
        <div className="relative mb-8 flex h-64 w-64 items-center justify-center">

          {/* Orbit Circle */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute h-56 w-56 rounded-full border border-dashed border-[#15C37E]/30"
          >
            <div className="absolute -top-2 left-1/2 h-5 w-5 -translate-x-1/2 rounded-full bg-[#F28C28] shadow-lg shadow-orange-200" />
          </motion.div>

          {/* Main Floating Shape */}
          <motion.div
            animate={{
              y: [0, -18, 0],
              rotate: [0, 8, -8, 0],
              scale: [1, 1.04, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative flex h-36 w-36 items-center justify-center rounded-[35%] bg-gradient-to-br from-[#15C37E] to-[#0FA66A] shadow-2xl shadow-green-200"
          >
            <Leaf size={65} strokeWidth={1.5} className="text-white" />

            {/* Small Decorative Circle */}
            <div className="absolute -right-3 top-5 h-7 w-7 rounded-full border-4 border-white bg-[#F28C28]" />
          </motion.div>

          {/* Floating Dots */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute left-4 top-12 h-4 w-4 rounded-full bg-[#F28C28]"
          />

          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-10 right-5 h-6 w-6 rounded-full bg-[#15C37E]/30"
          />

        </div>

        {/* 404 Number */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-8xl font-extrabold tracking-tight text-[#15C37E] md:text-9xl"
        >
          404
        </motion.h1>

        {/* Text */}
        <h2 className="mt-3 text-2xl font-bold text-[#1F2937] md:text-3xl">
          Oops! Page Not Found
        </h2>

        <p className="mt-4 max-w-md text-sm leading-7 text-gray-500">
          Looks like this page has wandered off.
          Don't worry, let's get you back to your store.
        </p>

        {/* Back Home Button */}
        <Link
          to="/dashboard"
          className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-[#15C37E] px-7 py-3.5 font-semibold text-white shadow-lg shadow-green-100 transition-all duration-300 hover:-translate-y-1 hover:bg-[#0FA66A] hover:shadow-xl"
        >
          <Home size={19} />

          Back to Dashboard

          <ArrowLeft
            size={17}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
        </Link>

        {/* Footer */}
        <div className="mt-12 flex items-center gap-2 text-xs text-gray-400">
          <Leaf size={14} className="text-[#15C37E]" />
          GreenStore Admin Dashboard
        </div>

      </motion.div>
    </div>
  );
}

export default NotFoundPage;
