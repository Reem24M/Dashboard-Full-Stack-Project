
import { useState } from "react";
import { useForm } from "react-hook-form";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";

import {
  loginSchema,
  type LoginFormData,
} from "../utils/loginSchema";
import useAuth from "../hooks/useAuth";
import { Login } from "../Services/authService";
import { useNavigate } from "react-router-dom";

function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: valibotResolver(loginSchema),
  });
  const navigate = useNavigate()
  const { login } = useAuth()

  async function onSubmit(data: LoginFormData) {
    try {

      console.log("Login Data:", data);

      // Api call from backend
      const res = await Login(data);
      // get the res data from apii call
      const userDate = {

        name: res.user.name,
        email: res.user.email,
        password: res.user.password,
        role: res.user.role
      }
      console.log(userDate)
      // then send the data to context
      login(userDate, res.token)
      localStorage.setItem('token', res.token)
      localStorage.setItem('user', JSON.stringify(userDate))
      navigate('/dashboard')

    } catch (error) {
      console.log(error)
      alert("this user not found")
    }

  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5"
    >
      {/* Email Field */}
      <div className="space-y-2">
        <label
          htmlFor="email"
          className="text-sm font-semibold text-[#1F2937]"
        >
          Email Address
        </label>

        <div className="relative">
          <Mail
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            id="email"
            type="email"
            placeholder="admin@greenstore.com"
            {...register("email")}
            className="w-full rounded-xl border border-[#E5EDE8] bg-[#F8FBF9] py-3.5 pl-11 pr-4 text-sm outline-none transition-all placeholder:text-gray-400 focus:border-[#15C37E] focus:bg-white focus:ring-4 focus:ring-[#15C37E]/10"
          />
        </div>

        {errors.email && (
          <p className="text-xs font-medium text-red-500">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Password Field */}
      <div className="space-y-2">
        <label
          htmlFor="password"
          className="text-sm font-semibold text-[#1F2937]"
        >
          Password
        </label>

        <div className="relative">
          <Lock
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            {...register("password")}
            className="w-full rounded-xl border border-[#E5EDE8] bg-[#F8FBF9] py-3.5 pl-11 pr-12 text-sm outline-none transition-all placeholder:text-gray-400 focus:border-[#15C37E] focus:bg-white focus:ring-4 focus:ring-[#15C37E]/10"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors hover:text-[#15C37E]"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <EyeOff size={19} />
            ) : (
              <Eye size={19} />
            )}
          </button>
        </div>

        {errors.password && (
          <p className="text-xs font-medium text-red-500">
            {errors.password.message}
          </p>
        )}
      </div>

      {/* Remember Me & Forgot Password */}
      <div className="flex items-center justify-between gap-3">
        <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-600">
          <input
            type="checkbox"
            className="h-4 w-4 accent-[#15C37E]"
          />
          Remember me
        </label>

        <button
          type="button"
          className="text-sm font-semibold text-[#0FA66A] transition-colors hover:text-[#087C50]"
        >
          Forgot Password?
        </button>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#15C37E] py-3.5 font-semibold text-white shadow-lg shadow-[#15C37E]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0FA66A] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Signing In..." : "Sign In"}
      </button>
    </form>
  );
}

export default LoginForm;
