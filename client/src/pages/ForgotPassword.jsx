import { memo, useState } from "react";
import { MdEmail, MdArrowBack, MdCheckCircle } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import Alert from "../components/Alert";
import LoadingButton from "../components/LoadingButton";

function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [emailError, setEmailError] = useState("");
  const navigate = useNavigate();

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  async function handleSendCode(e) {
    e.preventDefault();
    setError("");
    setEmailError("");

    if (!email) {
      setEmailError("Please enter your email address");
      return;
    }

    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email address");
      return;
    }

    setIsLoading(true);
    try {
      setStep(2);
    } catch (error) {
      setError("Failed to send code. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  function handleContinueToVerify() {
    navigate("/verify-otp", { state: { email } });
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

          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-gray-500 hover:text-gray-900 transition-colors mb-6 sm:mb-8"
          >
            <MdArrowBack size={16} className="sm:w-5 sm:h-5" />
            Back to login
          </Link>

          <div className="flex items-center gap-2.5 mb-8 sm:mb-10">
            <div className="w-8 sm:w-9 h-8 sm:h-9 bg-emerald-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs sm:text-sm">B</span>
            </div>
            <span className="text-base sm:text-lg font-semibold text-gray-900 tracking-tight">
              BudgetApp
            </span>
          </div>

          {/* Progress */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${step >= 1 ? "bg-emerald-600 text-white" : "bg-gray-200 text-gray-600"}`}>
                  1
                </div>
                <span className={`text-xs sm:text-sm font-medium ${step >= 1 ? "text-emerald-600" : "text-gray-500"}`}>Email</span>
              </div>
              <div className={`flex-1 h-1 mx-2 rounded ${step >= 2 ? "bg-emerald-600" : "bg-gray-200"}`} />
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${step >= 2 ? "bg-emerald-600 text-white" : "bg-gray-200 text-gray-600"}`}>
                  2
                </div>
                <span className={`text-xs sm:text-sm font-medium ${step >= 2 ? "text-emerald-600" : "text-gray-500"}`}>Verify</span>
              </div>
            </div>
          </div>

          {step === 1 ? (
            <>
              <div className="mb-6 sm:mb-8">
                <h1 className="text-2xl sm:text-4xl font-bold text-gray-900 tracking-tight mb-2">
                  Forgot password?
                </h1>
                <p className="text-sm sm:text-base text-gray-500">
                  No worries. Enter your email and we'll send you a reset code.
                </p>
              </div>

              <form className="space-y-4 sm:space-y-5" onSubmit={handleSendCode}>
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

                <LoadingButton
                  type="submit"
                  isLoading={isLoading}
                  className="relative w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-2.5 sm:py-3.5 px-6 rounded-lg sm:rounded-xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-emerald-500/20 active:scale-[0.98] shadow-lg shadow-emerald-500/25"
                >
                  Send Reset Code
                </LoadingButton>
              </form>
            </>
          ) : (
            <>
              <div className="mb-6 sm:mb-8">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center">
                    <MdCheckCircle className="text-emerald-600" size={32} />
                  </div>
                </div>
                <h1 className="text-2xl sm:text-4xl font-bold text-gray-900 tracking-tight mb-2 text-center">
                  Check your email
                </h1>
                <p className="text-sm sm:text-base text-gray-500 text-center">
                  We've sent a 6-digit code to <strong className="text-gray-700">{email}</strong>. It's valid for 10 minutes.
                </p>
              </div>

              <button
                type="button"
                onClick={handleContinueToVerify}
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-2.5 sm:py-3.5 px-6 rounded-lg sm:rounded-xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-emerald-500/20 active:scale-[0.98] shadow-lg shadow-emerald-500/25"
              >
                Continue to Verification
              </button>

              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  setEmail("");
                }}
                className="w-full mt-3 text-emerald-600 hover:text-emerald-700 font-medium py-2.5 sm:py-3 transition-colors text-sm sm:text-base"
              >
                Use a different email
              </button>
            </>
          )}
        </div>
      </div>

      {/* Image */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gray-900 overflow-hidden min-h-screen">
        <img
          src="https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=1200&auto=format&fit=crop&q=80"
          alt="Security"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent" />
        <div className="relative z-10 flex flex-col justify-end p-8 xl:p-16 h-full">
          <h2 className="text-2xl xl:text-4xl font-bold text-white mb-3 xl:mb-4 leading-tight">
            Security first
          </h2>
          <p className="text-sm xl:text-lg text-gray-300 leading-relaxed">
            We use secure codes to protect your account. Your financial data is
            always safe.
          </p>
        </div>
      </div>
    </div>
  );
}

export default memo(ForgotPassword);
