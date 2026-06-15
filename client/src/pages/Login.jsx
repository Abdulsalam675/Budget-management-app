import { memo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { MdEmail, MdLock, MdVisibility, MdVisibilityOff } from "react-icons/md";
import Alert from "../components/Alert";
import LoadingButton from "../components/LoadingButton";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [emailError, setEmailError] = useState("");
  const { onAuthSuccess } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/dashboard";

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  async function handleLogin(e) {
    e.preventDefault();
    setError("");
    setEmailError("");

    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email address");
      return;
    }

    setIsLoading(true);
    const userData = { email, password };

    try {
      const response = await api.post("/auth/login", userData);

      const data = response.data;
      if (data.success) {
        onAuthSuccess(data.accessToken, data.user);
        navigate(from, { replace: true });
      } else {
        setError(data.message || "Login failed. Please try again.");
      }
    } catch (error) {
      setError("An error occurred. Please try again later.");
      console.error("Login error:", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen w-full flex flex-col-reverse lg:flex-row">
      {/* Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-4 sm:px-8 lg:px-16 xl:px-24 py-8 sm:py-12 bg-white min-h-screen lg:min-h-auto">
        <div className="max-w-md w-full mx-auto">
          <Alert
            message={error}
            type="error"
            onClose={() => setError("")}
            autoClose={false}
          />

          {/* Logo */}
          <div className="flex items-center gap-2.5 mb-8 sm:mb-10">
            <div className="w-8 sm:w-9 h-8 sm:h-9 bg-emerald-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs sm:text-sm">B</span>
            </div>
            <span className="text-base sm:text-lg font-semibold text-gray-900 tracking-tight">
              BudgetApp
            </span>
          </div>

          {/* Heading */}
          <div className="mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-4xl font-bold text-gray-900 tracking-tight mb-2">
              Welcome back
            </h1>
            <p className="text-sm sm:text-base text-gray-500">
              Sign in to manage your budget and track expenses
            </p>
          </div>

          {/* Form */}
          <form className="space-y-4 sm:space-y-5" onSubmit={handleLogin}>
            {/* Email */}
            <div className="space-y-1.5">
              <label
                htmlFor="email"
                className="block text-xs sm:text-sm font-medium text-gray-700"
              >
                Email address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <MdEmail className="h-4 sm:h-5 w-4 sm:w-5 text-gray-400" />
                </div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setEmailError("");
                  }}
                  placeholder="you@example.com"
                  className={`w-full bg-gray-50 border ${emailError ? "border-red-300" : "border-gray-200"} text-gray-900 placeholder-gray-400 py-2.5 sm:py-3 pl-10 sm:pl-11 pr-4 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 ${emailError ? "focus:ring-red-500/20 focus:border-red-500" : "focus:ring-emerald-500/20 focus:border-emerald-500"} transition-all duration-200 text-sm`}
                />
              </div>
              {emailError && (
                <p className="text-xs text-red-600 mt-1">{emailError}</p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label
                htmlFor="password"
                className="block text-xs sm:text-sm font-medium text-gray-700"
              >
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <MdLock className="h-4 sm:h-5 w-4 sm:w-5 text-gray-400" />
                </div>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 py-2.5 sm:py-3 pl-10 sm:pl-11 pr-10 sm:pr-11 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-200 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? (
                    <MdVisibilityOff className="h-4 sm:h-5 w-4 sm:w-5" />
                  ) : (
                    <MdVisibility className="h-4 sm:h-5 w-4 sm:w-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember + Forgot */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-0">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-gray-300 text-emerald-500 focus:ring-emerald-500/20"
                />
                <span className="text-xs sm:text-sm text-gray-600">
                  Remember me
                </span>
              </label>
              <Link
                to="/forgot-password"
                className="text-xs sm:text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit */}
            <LoadingButton
              type="submit"
              isLoading={isLoading}
              className="relative w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-2.5 sm:py-3.5 px-6 rounded-lg sm:rounded-xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-emerald-500/20 active:scale-[0.98] shadow-lg shadow-emerald-500/25"
            >
              Sign In
            </LoadingButton>
          </form>

          {/* Sign Up Link */}
          <p className="mt-6 sm:mt-8 text-center text-xs sm:text-sm text-gray-500">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="font-semibold text-emerald-600 hover:text-emerald-700 transition-colors"
            >
              Create account
            </Link>
          </p>
        </div>
      </div>

      {/* Image */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gray-900 overflow-hidden min-h-screen">
        <img
          src="https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=1200&auto=format&fit=crop&q=80"
          alt="Financial planning"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent" />

        {/* Content overlay */}
        <div className="relative z-10 flex flex-col justify-end p-8 xl:p-16 h-full">
          <div className="max-w-md">
            <h2 className="text-2xl xl:text-4xl font-bold text-white mb-3 xl:mb-4 leading-tight">
              Take control of your finances
            </h2>
            <p className="text-sm xl:text-lg text-gray-300 leading-relaxed">
              Track expenses, set budgets, and achieve your financial goals with
              smart insights.
            </p>

            {/* Stats */}
            <div className="flex gap-6 xl:gap-8 mt-6 xl:mt-8 pt-6 xl:pt-8 border-t border-white/10">
              <div>
                <p className="text-xl xl:text-2xl font-bold text-white">10K+</p>
                <p className="text-xs xl:text-sm text-gray-400 mt-0.5">
                  Active users
                </p>
              </div>
              <div>
                <p className="text-xl xl:text-2xl font-bold text-white">₦2B+</p>
                <p className="text-xs xl:text-sm text-gray-400 mt-0.5">
                  Tracked
                </p>
              </div>
              <div>
                <p className="text-xl xl:text-2xl font-bold text-white">99%</p>
                <p className="text-xs xl:text-sm text-gray-400 mt-0.5">
                  Satisfaction
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(Login);
