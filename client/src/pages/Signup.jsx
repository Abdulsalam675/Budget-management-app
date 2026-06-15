import { memo, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import {
  MdEmail,
  MdLock,
  MdPerson,
  MdVisibility,
  MdVisibilityOff,
} from "react-icons/md";
import Alert from "../components/Alert";
import LoadingButton from "../components/LoadingButton";

function Signup() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const { onAuthSuccess } = useAuth();
  const navigate = useNavigate();

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validatePassword = (password) => {
    return password.length >= 8 && /\d/.test(password);
  };

  async function handleSignup(e) {
    e.preventDefault();
    setError("");
    setPasswordError("");

    if (!firstName || !lastName || !email || !password) {
      setError("Please fill in all fields");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    if (!validatePassword(password)) {
      setPasswordError("Password must be at least 8 characters with a number");
      return;
    }

    if (!agreed) {
      setError("Please agree to the terms and conditions");
      return;
    }

    setIsLoading(true);

    // Clean up user string inputs before sending them to the database
    const newUser = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim().toLowerCase(),
      password,
    };

    try {
      const response = await api.post("/auth/signup", newUser);
      const data = response.data;

      if (data.success) {
        onAuthSuccess(data.accessToken, data.user);
        navigate("/dashboard", { replace: true }); // Prevent users from clicking "back" into signup
      } else {
        setError(data.message || "Signup failed. Please try again.");
      }
    } catch (error) {
      // Read the exact error message sent from your backend if available
      const backendMessage = error.response?.data?.message;
      setError(backendMessage || "An error occurred. Please try again later.");
      console.error("Signup error:", error);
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
              Create account
            </h1>
            <p className="text-sm sm:text-base text-gray-500">
              Get started with your personal budget manager
            </p>
          </div>

          {/* Form */}
          <form className="space-y-3 sm:space-y-4" onSubmit={handleSignup}>
            {/* First Name */}
            <div className="space-y-1.5">
              <label
                htmlFor="firstname"
                className="block text-xs sm:text-sm font-medium text-gray-700"
              >
                First name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <MdPerson className="h-4 sm:h-5 w-4 sm:w-5 text-gray-400" />
                </div>
                <input
                  id="firstname"
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="John"
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 py-2.5 sm:py-3 pl-10 sm:pl-11 pr-4 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-200 text-sm"
                />
              </div>
            </div>

            {/* Last Name */}
            <div className="space-y-1.5">
              <label
                htmlFor="lastname"
                className="block text-xs sm:text-sm font-medium text-gray-700"
              >
                Last name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <MdPerson className="h-4 sm:h-5 w-4 sm:w-5 text-gray-400" />
                </div>
                <input
                  id="lastname"
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Doe"
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 py-2.5 sm:py-3 pl-10 sm:pl-11 pr-4 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-200 text-sm"
                />
              </div>
            </div>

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
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 py-2.5 sm:py-3 pl-10 sm:pl-11 pr-4 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-200 text-sm"
                />
              </div>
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
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setPasswordError("");
                  }}
                  placeholder="Min. 8 characters"
                  className={`w-full bg-gray-50 border ${passwordError ? "border-red-300" : "border-gray-200"} text-gray-900 placeholder-gray-400 py-2.5 sm:py-3 pl-10 sm:pl-11 pr-10 sm:pr-11 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 ${passwordError ? "focus:ring-red-500/20 focus:border-red-500" : "focus:ring-emerald-500/20 focus:border-emerald-500"} transition-all duration-200 text-sm`}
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
              {passwordError && (
                <p className="text-xs text-red-600 mt-1">{passwordError}</p>
              )}
            </div>

            {/* Terms */}
            <label className="flex items-start gap-2 sm:gap-3 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="w-4 h-4 mt-0.5 rounded border-gray-300 text-emerald-500 focus:ring-emerald-500/20"
              />
              <span className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                I agree to the{" "}
                <Link
                  to="#"
                  className="font-medium text-emerald-600 hover:text-emerald-700"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  to="#"
                  className="font-medium text-emerald-600 hover:text-emerald-700"
                >
                  Privacy Policy
                </Link>
              </span>
            </label>

            {/* Submit */}
            <LoadingButton
              type="submit"
              isLoading={isLoading}
              className="relative w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-2.5 sm:py-3.5 px-6 rounded-lg sm:rounded-xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-emerald-500/20 active:scale-[0.98] shadow-lg shadow-emerald-500/25 mt-2"
            >
              Create Account
            </LoadingButton>
          </form>

          {/* Login Link */}
          <p className="mt-6 sm:mt-8 text-center text-xs sm:text-sm text-gray-500">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-emerald-600 hover:text-emerald-700 transition-colors"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>

      {/* Image */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gray-900 overflow-hidden min-h-screen">
        <img
          src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1200&auto=format&fit=crop&q=80"
          alt="Budget planning"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent" />

        <div className="relative z-10 flex flex-col justify-end p-8 xl:p-16 h-full">
          <div className="max-w-md">
            <h2 className="text-2xl xl:text-4xl font-bold text-white mb-3 xl:mb-4 leading-tight">
              Start your financial journey
            </h2>
            <p className="text-sm xl:text-lg text-gray-300 leading-relaxed">
              Join thousands of users who trust BudgetApp to manage their money
              smarter.
            </p>

            <div className="flex gap-6 xl:gap-8 mt-6 xl:mt-8 pt-6 xl:pt-8 border-t border-white/10">
              <div>
                <p className="text-xl xl:text-2xl font-bold text-white">Free</p>
                <p className="text-xs xl:text-sm text-gray-400 mt-0.5">
                  Forever
                </p>
              </div>
              <div>
                <p className="text-xl xl:text-2xl font-bold text-white">
                  Secure
                </p>
                <p className="text-xs xl:text-sm text-gray-400 mt-0.5">
                  Bank-level
                </p>
              </div>
              <div>
                <p className="text-xl xl:text-2xl font-bold text-white">
                  Smart
                </p>
                <p className="text-xs xl:text-sm text-gray-400 mt-0.5">
                  AI insights
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(Signup);
