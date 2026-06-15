import { memo, useState } from "react";
import {
  MdLock,
  MdVisibility,
  MdVisibilityOff,
  MdArrowBack,
  MdCheckCircle,
} from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import Alert from "../components/Alert";
import LoadingButton from "../components/LoadingButton";

function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const validatePassword = (password) => {
    return password.length >= 8 && /\d/.test(password);
  };

  async function handleResetPassword(e) {
    e.preventDefault();
    setError("");
    setPasswordError("");

    if (!password || !confirmPassword) {
      setError("Please fill in all fields");
      return;
    }

    if (!validatePassword(password)) {
      setPasswordError("Password must be at least 8 characters with a number");
      return;
    }

    if (password !== confirmPassword) {
      setPasswordError("Passwords do not match");
      return;
    }

    setIsLoading(true);
    try {
      // API call will be handled by user
      setSuccess(true);
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (error) {
      setError("Failed to reset password. Please try again.");
      console.error("Reset password error:", error);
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

          {success && (
            <div className="fixed inset-0 flex items-center justify-center z-50 backdrop-blur-sm">
              <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 max-w-sm mx-4">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center">
                    <MdCheckCircle className="text-emerald-600" size={32} />
                  </div>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 text-center mb-2">
                  Password reset successfully
                </h2>
                <p className="text-sm sm:text-base text-gray-500 text-center">
                  Your password has been changed. Redirecting to login...
                </p>
              </div>
            </div>
          )}

          <Link
            to="/verify-otp"
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-gray-500 hover:text-gray-900 transition-colors mb-6 sm:mb-8"
          >
            <MdArrowBack size={16} className="sm:w-5 sm:h-5" />
            Back
          </Link>

          <div className="flex items-center gap-2.5 mb-8 sm:mb-10">
            <div className="w-8 sm:w-9 h-8 sm:h-9 bg-emerald-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs sm:text-sm">B</span>
            </div>
            <span className="text-base sm:text-lg font-semibold text-gray-900 tracking-tight">
              BudgetApp
            </span>
          </div>

          <div className="mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-4xl font-bold text-gray-900 tracking-tight mb-2">
              Create new password
            </h1>
            <p className="text-sm sm:text-base text-gray-500">
              Make it strong and secure for your account.
            </p>
          </div>

          <form
            className="space-y-4 sm:space-y-5"
            onSubmit={handleResetPassword}
          >
            <div className="space-y-1.5">
              <label
                htmlFor="password"
                className="block text-xs sm:text-sm font-medium text-gray-700"
              >
                New password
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
                  placeholder="Min. 8 characters with a number"
                  className={`w-full bg-gray-50 border ${passwordError ? "border-red-300" : "border-gray-200"} text-gray-900 placeholder-gray-400 py-2.5 sm:py-3 pl-10 sm:pl-11 pr-10 sm:pr-11 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 ${passwordError ? "focus:ring-red-500/20 focus:border-red-500" : "focus:ring-emerald-500/20 focus:border-emerald-500"} transition-all duration-200 text-sm`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <MdVisibilityOff className="h-4 sm:h-5 w-4 sm:w-5" />
                  ) : (
                    <MdVisibility className="h-4 sm:h-5 w-4 sm:w-5" />
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="confirm"
                className="block text-xs sm:text-sm font-medium text-gray-700"
              >
                Confirm password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <MdLock className="h-4 sm:h-5 w-4 sm:w-5 text-gray-400" />
                </div>
                <input
                  id="confirm"
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    setPasswordError("");
                  }}
                  placeholder="Repeat password"
                  className={`w-full bg-gray-50 border ${passwordError ? "border-red-300" : "border-gray-200"} text-gray-900 placeholder-gray-400 py-2.5 sm:py-3 pl-10 sm:pl-11 pr-10 sm:pr-11 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 ${passwordError ? "focus:ring-red-500/20 focus:border-red-500" : "focus:ring-emerald-500/20 focus:border-emerald-500"} transition-all duration-200 text-sm`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-gray-600"
                >
                  {showConfirmPassword ? (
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

            <LoadingButton
              type="submit"
              isLoading={isLoading}
              className="relative w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-2.5 sm:py-3.5 px-6 rounded-lg sm:rounded-xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-emerald-500/20 active:scale-[0.98] shadow-lg shadow-emerald-500/25 mt-2"
            >
              Reset Password
            </LoadingButton>
          </form>
        </div>
      </div>

      {/* Image */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gray-900 overflow-hidden min-h-screen">
        <img
          src="https://images.unsplash.com/photo-1633265486064-086b219458ec?w=1200&auto=format&fit=crop&q=80"
          alt="Security"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent" />
        <div className="relative z-10 flex flex-col justify-end p-8 xl:p-16 h-full">
          <h2 className="text-2xl xl:text-4xl font-bold text-white mb-3 xl:mb-4 leading-tight">
            Secure your account
          </h2>
          <p className="text-sm xl:text-lg text-gray-300 leading-relaxed">
            A strong password keeps your financial data protected.
          </p>
        </div>
      </div>
    </div>
  );
}

export default memo(ResetPassword);
