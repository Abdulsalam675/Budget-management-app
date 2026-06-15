import { memo } from "react";
import { MdClose, MdCheckCircle, MdError, MdInfo } from "react-icons/md";

function Alert({ message, type = "info", onClose, autoClose = true }) {
  if (!message) return null;

  const config = {
    success: {
      bg: "bg-emerald-50",
      border: "border-emerald-200",
      icon: <MdCheckCircle className="text-emerald-600" size={20} />,
      textColor: "text-emerald-900",
      closeColor: "hover:bg-emerald-100",
    },
    error: {
      bg: "bg-red-50",
      border: "border-red-200",
      icon: <MdError className="text-red-600" size={20} />,
      textColor: "text-red-900",
      closeColor: "hover:bg-red-100",
    },
    info: {
      bg: "bg-blue-50",
      border: "border-blue-200",
      icon: <MdInfo className="text-blue-600" size={20} />,
      textColor: "text-blue-900",
      closeColor: "hover:bg-blue-100",
    },
  };

  const style = config[type] || config.info;

  return (
    <div
      className={`fixed top-4 right-4 max-w-sm w-full mx-4 ${style.bg} border ${style.border} rounded-lg p-4 shadow-lg z-50 animate-in fade-in slide-in-from-top-2 duration-300`}
      role="alert"
    >
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 mt-0.5">{style.icon}</div>
        <div className="flex-1">
          <p className={`text-sm font-medium ${style.textColor}`}>{message}</p>
        </div>
        <button
          onClick={onClose}
          className={`ml-2 p-1 rounded transition-colors ${style.closeColor}`}
          aria-label="Close alert"
        >
          <MdClose size={18} />
        </button>
      </div>
    </div>
  );
}

export default memo(Alert);
