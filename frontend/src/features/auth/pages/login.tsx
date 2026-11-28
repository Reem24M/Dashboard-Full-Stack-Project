
import { motion } from "framer-motion";
import { Leaf, Sprout, ShieldCheck } from "lucide-react";
import LoginForm from "../components/loginForm";

const floatingLeaves = [
  { top: "10%", left: "12%", size: 35, duration: 5 },
  { top: "20%", left: "80%", size: 25, duration: 7 },
  { top: "75%", left: "15%", size: 30, duration: 6 },
  { top: "80%", left: "85%", size: 40, duration: 8 },
  { top: "45%", left: "5%", size: 22, duration: 6 },
  { top: "40%", left: "92%", size: 30, duration: 7 },
];

function LoginPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#E6F8F0] px-4 py-8">

      {/* Background Waves */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M0 0 H1440 V220 C1100 340 900 100 600 230 C300 360 150 200 0 300 Z"
            fill="#C9F1DE"
          />

          <path
            d="M0 900 V650 C250 540 450 820 750 670 C1050 520 1250 750 1440 610 V900 Z"
            fill="#B4EBD1"
          />

          <path
            d="M0 450 C300 350 450 540 720 430 C1000 320 1200 480 1440 370"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3"
            opacity="0.5"
          />
        </svg>

        {/* Floating Background Leaves */}
        {floatingLeaves.map((leaf, index) => (
          <motion.div
            key={index}
            className="absolute text-[#15C37E]"
            style={{
              top: leaf.top,
              left: leaf.left,
              opacity: 0.25,
            }}
            animate={{
              y: [0, -20, 0],
              x: [0, 10, -8, 0],
              rotate: [0, 15, -10, 0],
            }}
            transition={{
              duration: leaf.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Leaf size={leaf.size} strokeWidth={1.5} />
          </motion.div>
        ))}
      </div>

      {/* Main Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 25, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 grid w-full max-w-[760px] overflow-hidden rounded-3xl border border-white/70 bg-white shadow-2xl shadow-[#0FA66A]/10 md:grid-cols-2"
      >

        {/* Left Branding Section */}
        <section className="relative flex min-h-[230px] flex-col items-center justify-center overflow-hidden bg-[#15C37E] px-6 py-10 text-center text-white md:min-h-[430px]">

          {/* Decorative Circles */}
          <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full border border-white/20" />
          <div className="absolute -bottom-20 -right-16 h-64 w-64 rounded-full border border-white/20" />

          {/* Small Animated Leaves */}
          <motion.div
            className="absolute left-[15%] top-[20%]"
            animate={{ y: [0, -15, 0], rotate: [0, 20, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <Leaf size={28} className="text-white/40" />
          </motion.div>

          <motion.div
            className="absolute bottom-[20%] right-[15%]"
            animate={{ y: [0, 15, 0], rotate: [0, -20, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            <Leaf size={35} className="text-white/40" />
          </motion.div>

          {/* Main Logo */}
          <motion.div
            animate={{
              y: [0, -15, 0],
              rotate: [0, 8, -8, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative z-10 mb-6 flex h-24 w-24 items-center justify-center rounded-[28px] bg-white/20 shadow-xl backdrop-blur-sm"
          >
            <Leaf size={58} strokeWidth={1.8} />
          </motion.div>

          <div className="relative z-10">
            <h1 className="text-3xl font-bold tracking-tight">
              GreenStore
            </h1>

            <p className="mt-2 text-sm text-white/80">
              Admin Dashboard
            </p>

            <div className="mx-auto mt-6 h-1 w-12 rounded-full bg-white/60" />

            <p className="mt-5 max-w-[230px] text-sm leading-6 text-white/85">
              Manage your store and grow your business with ease.
            </p>
          </div>

          <div className="absolute bottom-5 flex items-center gap-2 text-xs text-white/70">
            <Sprout size={16} />
            <span>Growing naturally</span>
          </div>
        </section>

        {/* Right Login Section */}
        <section className="flex flex-col justify-center px-6 py-9 sm:px-9 md:px-8">

          <div className="mb-7">
            <h2 className="text-2xl font-bold text-[#1F2937]">
              Welcome Back!
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Sign in to access your dashboard
            </p>
          </div>

          <LoginForm />

          <div className="mt-7 flex items-center justify-center gap-2 border-t border-[#E5EDE8] pt-5 text-xs text-gray-400">
            <ShieldCheck size={16} className="text-[#15C37E]" />
            <span>Secure Admin Access</span>
          </div>

        </section>
      </motion.div>

    </main>
  );
}

export default LoginPage;
