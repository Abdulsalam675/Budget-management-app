import { memo } from "react";
import { MdTrendingUp, MdTrendingDown, MdAccountBalance } from "react-icons/md";

function Card({ title, value, type }) {
  const styles = {
    balance: {
      icon: <MdAccountBalance size={20} />,
      bg: "bg-blue-50",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      textColor: "text-gray-900",
      labelColor: "text-gray-500",
      border: "border-blue-100",
    },
    income: {
      icon: <MdTrendingUp size={20} />,
      bg: "bg-emerald-50",
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
      textColor: "text-gray-900",
      labelColor: "text-gray-500",
      border: "border-emerald-100",
    },
    expense: {
      icon: <MdTrendingDown size={20} />,
      bg: "bg-rose-50",
      iconBg: "bg-rose-100",
      iconColor: "text-rose-600",
      textColor: "text-gray-900",
      labelColor: "text-gray-500",
      border: "border-rose-100",
    },
  };

  const style = styles[type] || styles.balance;

  return (
    <div
      className={`flex-1 min-w-[140px] p-5 rounded-xl border ${style.border} ${style.bg}`}
    >
      <div className="flex items-center gap-3 mb-3">
        <div
          className={`w-10 h-10 rounded-lg ${style.iconBg} flex items-center justify-center ${style.iconColor}`}
        >
          {style.icon}
        </div>
        <span className={`text-sm font-medium ${style.labelColor}`}>
          {title}
        </span>
      </div>
      <div
        className={`text-2xl sm:text-3xl font-bold ${style.textColor} tabular-nums`}
      >
        ₦
        {value.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}
      </div>
    </div>
  );
}

export default memo(Card);
