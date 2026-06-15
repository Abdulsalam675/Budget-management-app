import { memo } from "react";
import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const data = payload[0].payload;

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-3 shadow-lg">
      <div className="flex items-center gap-2 mb-1">
        <div
          className="w-2.5 h-2.5 rounded-full"
          style={{ backgroundColor: data.color }}
        />
        <span className="text-gray-700 font-medium text-sm">{data.name}</span>
      </div>
      <p className="text-gray-900 font-bold text-lg tabular-nums">
        ₦{data.value.toLocaleString()}
      </p>
    </div>
  );
};

function PieChart({ data, total, title, subtitle, centerLabel }) {
  const defaultColors = [
    "#f59e0b",
    "#ef4444",
    "#3b82f6",
    "#8b5cf6",
    "#ec4899",
    "#06b6d4",
    "#6b7280",
  ];

  const chartData = data.map((item, index) => ({
    ...item,
    color: item.color || defaultColors[index % defaultColors.length],
  }));

  return (
    <div className="w-full bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
      </div>

      <div className="w-full h-[280px] sm:h-[320px] relative">
        {chartData.length > 0 ? (
          <>
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius="60%"
                  outerRadius="85%"
                  paddingAngle={3}
                  dataKey="value"
                  stroke="none"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </RechartsPieChart>
            </ResponsiveContainer>

            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xs text-gray-400 uppercase tracking-wider">
                {centerLabel}
              </span>
              <span className="text-2xl sm:text-3xl font-bold text-gray-900 tabular-nums mt-1">
                ₦{total.toLocaleString()}
              </span>
            </div>
          </>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-gray-400">
            <p className="text-sm">No data yet</p>
          </div>
        )}
      </div>

      {chartData.length > 0 && (
        <div className="mt-5 pt-4 border-t border-gray-100 grid grid-cols-2 gap-3">
          {chartData.map((item) => (
            <div key={item.name} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <div className="min-w-0">
                <p className="text-sm text-gray-700 truncate">{item.name}</p>
                <p className="text-xs text-gray-400">
                  ₦{item.value.toLocaleString()} (
                  {((item.value / total) * 100).toFixed(0)}%)
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default memo(PieChart);
