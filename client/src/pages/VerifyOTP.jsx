import { memo, useRef, useState } from "react";
import { MdArrowBack, MdRefresh } from "react-icons/md";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Alert from "../components/Alert";
import LoadingButton from "../components/LoadingButton";

function VerifyOTP() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [resendLoading, setResendLoading] = useState(false);
  const inputRefs = useRef([]);
  const location = useLocation();
  const email = location.state?.email || "your email";
  const navigate = useNavigate();

  const handleInput = (index, value) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  async function handleVerifyCode(e) {
    e.preventDefault();
    setError("");

    const code = otp.join("");
    if (code.length !== 6) {
      setError("Please enter all 6 digits");
      return;
    }

    setIsLoading(true);
    try {
      // API call will be handled by user
      navigate("/reset-password", { state: { email, code } });
    } catch (error) {
      setError("Invalid code. Please try again.");
      console.error("Verify code error:", error);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleResendCode() {
    setResendLoading(true);
    try {
      // API call will be handled by user
      setOtp(["", "", "", "", "", ""]);
      inputRefs.current[0]?.focus();
    } catch (error) {
      setError("Failed to resend code. Please try again.");
      console.error("Resend code error:", error);
    } finally {
      setResendLoading(false);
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

          <Link
            to="/forgot-password"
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
              Verify code
            </h1>
            <p className="text-sm sm:text-base text-gray-500">
              Enter the 6-digit code sent to{" "}
              <strong className="text-gray-700">{email}</strong>
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleVerifyCode}>
            <div className="flex gap-2 sm:gap-3 justify-center">
              {Array.from({ length: 6 }).map((_, index) => (
                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={otp[index]}
                  onChange={(e) => handleInput(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="w-10 h-12 sm:w-12 sm:h-14 text-center text-xl sm:text-2xl font-bold bg-gray-50 border-2 border-gray-200 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-200"
                  autoFocus={index === 0}
                />
              ))}
            </div>

            <LoadingButton
              type="submit"
              isLoading={isLoading}
              className="relative w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-2.5 sm:py-3.5 px-6 rounded-lg sm:rounded-xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-emerald-500/20 active:scale-[0.98] shadow-lg shadow-emerald-500/25"
            >
              Verify Code
            </LoadingButton>

            <div className="text-center">
              <p className="text-xs sm:text-sm text-gray-500 mb-3">
                Didn't receive the code?
              </p>
              <button
                type="button"
                onClick={handleResendCode}
                disabled={resendLoading}
                className="inline-flex items-center gap-1.5 text-emerald-600 hover:text-emerald-700 font-medium transition-colors text-xs sm:text-sm disabled:opacity-50"
              >
                <MdRefresh
                  size={16}
                  className={resendLoading ? "animate-spin" : ""}
                />
                Resend code
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Image */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gray-900 overflow-hidden min-h-screen">
        <img
          src="https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&auto=format&fit=crop&q=80"
          alt="Verification"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent" />
        <div className="relative z-10 flex flex-col justify-end p-8 xl:p-16 h-full">
          <h2 className="text-2xl xl:text-4xl font-bold text-white mb-3 xl:mb-4 leading-tight">
            Secure verification
          </h2>
          <p className="text-sm xl:text-lg text-gray-300 leading-relaxed">
            Enter the code to confirm your identity and keep your account safe.
          </p>
        </div>
      </div>
    </div>
  );
}

export default memo(VerifyOTP);
