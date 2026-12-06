import { Search, LogOut, UserRound, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import useAuth from "../../features/auth/hooks/useAuth";

function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <motion.header
      initial={{ y: -15, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-40 flex h-[76px] items-center justify-between border-b border-[#E5EDE8] bg-white/95 px-8 backdrop-blur-md"
    >
      {/* Search */}
      <div className="group flex w-[360px] items-center gap-3 rounded-2xl border border-transparent bg-[#F5F8F6] px-4 py-3 transition-all duration-300 focus-within:border-[#15C37E]/30 focus-within:bg-white focus-within:shadow-[0_0_0_4px_rgba(21,195,126,0.08)]">
        <Search
          size={19}
          className="text-[#9AA9A0] transition-colors group-focus-within:text-[#15C37E]"
        />

        <input
          type="text"
          placeholder="Search anything..."
          className="w-full bg-transparent text-sm text-[#1F2937] outline-none placeholder:text-[#A3AEA7]"
        />

        <span className="hidden rounded-md border border-[#E2EAE4] bg-white px-2 py-1 text-[10px] font-medium text-[#9AA9A0] sm:block">
          /
        </span>
      </div>

      {/* User Actions */}
      {user ? (
        <div className="flex items-center gap-5">
          <div className="hidden items-center gap-3 sm:flex">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E9F8F0] text-[#15C37E]">
              <UserRound size={20} />
            </div>

            <div>
              <p className="text-sm font-semibold text-[#1F2937]">
                {user.name}
              </p>

              <p className="mt-0.5 text-xs text-[#9AA9A0]">
                Store Manager
              </p>
            </div>

            <ChevronDown size={15} className="text-[#9AA9A0]" />
          </div>

          <div className="h-9 w-px bg-[#E8EEE9]" />

          <button
            onClick={handleLogout}
            className="group flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-[#7B8980] transition-all hover:bg-red-50 hover:text-red-500"
          >
            <LogOut
              size={17}
              className="transition-transform group-hover:-translate-x-0.5"
            />
            <span className="hidden sm:block">Logout</span>
          </button>
        </div>
      ) : (
        <button
          onClick={() => navigate("/login")}
          className="flex items-center gap-2 rounded-xl bg-[#15C37E] px-5 py-3 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(21,195,126,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0FA66A] hover:shadow-[0_6px_18px_rgba(21,195,126,0.25)]"
        >
          <UserRound size={17} />
          Admin Login
        </button>
      )}
    </motion.header>
  );
}

export default Navbar;