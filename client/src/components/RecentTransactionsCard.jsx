import { memo } from "react";
import { MdArrowUpward, MdArrowDownward } from "react-icons/md";

function RecentTransactionsCard({ transactions }) {
  const recent = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <div className="w-full bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-5 sm:px-6 py-5 border-b border-gray-100 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            Recent Transactions
          </h2>
          <p className="text-sm text-gray-500 mt-0.5">Your latest activity</p>
        </div>
        <span className="text-xs font-medium text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">
          Last 5
        </span>
      </div>

      <div className="divide-y divide-gray-50">
        {recent.length === 0 ? (
          <div className="px-5 sm:px-6 py-10 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 mb-3">
              <svg
                className="w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
            </div>
            <p className="text-sm text-gray-500">No transactions yet</p>
            <p className="text-xs text-gray-400 mt-1">
              Add your first transaction above
            </p>
          </div>
        ) : (
          recent.map((t) => (
            <div
              key={t._id}
              className="px-5 sm:px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors duration-150"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${t.type === "income" ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"}`}
                >
                  {t.type === "income" ? (
                    <MdArrowUpward size={18} />
                  ) : (
                    <MdArrowDownward size={18} />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {t.title || t.category || "Untitled"}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    <span className="capitalize">{t.category}</span>
                    <span className="mx-1.5 text-gray-300">•</span>
                    <span>
                      {t.date
                        ? new Date(t.date).toLocaleDateString("en-GB", {
                            day: "numeric",
                            month: "short",
                          })
                        : "-"}
                    </span>
                  </p>
                </div>
              </div>
              <div className="text-right shrink-0 ml-4">
                <p
                  className={`text-sm font-semibold tabular-nums ${t.type === "income" ? "text-emerald-600" : "text-red-600"}`}
                >
                  {t.type === "income" ? "+" : "-"}₦
                  {Number(t.amount).toLocaleString()}
                </p>
              </div>
            </div>
          ))
        )}
      </div>

      {transactions.length > 5 && (
        <div className="px-5 sm:px-6 py-3 border-t border-gray-100 text-center">
          <span className="text-xs text-gray-400">
            +{transactions.length - 5} more transactions
          </span>
        </div>
      )}
    </div>
  );
}

export default memo(RecentTransactionsCard);
