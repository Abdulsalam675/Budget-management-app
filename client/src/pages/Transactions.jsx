import { memo, useState } from "react";
import { MdClose, MdAdd, MdSearch } from "react-icons/md";
import { useOutletContext } from "react-router-dom";
import Alert from "../components/Alert";
import LoadingButton from "../components/LoadingButton";
import api from "../api/axios";

function Transactions() {
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [isLoadingAdd, setIsLoadingAdd] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const {
    transactions,
    setTransactions,
    setError: setLayoutError,
  } = useOutletContext();

  async function handleAddTransaction(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!type || !title || !category || !amount) {
      setError("Please fill in all fields");
      return;
    }

    if (Number(amount) <= 0) {
      setError("Amount must be greater than 0");
      return;
    }

    const newTransaction = {
      amount: Number(amount),
      type,
      title: title.trim(),
      category,
    };

    setIsLoadingAdd(true);
    try {
      const response = await api.post("/transactions", newTransaction);
      const data = response.data;

      if (data.success) {
        setTransactions((prev) => [...prev, data.transaction]);
        setSuccess("Transaction added successfully");

        // Clear all form states
        setAmount("");
        setType("");
        setTitle("");
        setCategory("");
      } else {
        setError(
          data.message || "Failed to add transaction. Please try again.",
        );
      }
    } catch (err) {
      // Read the exact error message sent from your backend if available
      const backendMessage = err.response?.data?.message;
      setError(backendMessage || "Error adding transaction");
      setLayoutError?.(err.message);
    } finally {
      setIsLoadingAdd(false);
    }
  }

  async function handleDelete(id) {
    setError("");
    setDeletingId(id);

    try {
      const response = await api.delete(`/transactions/${id}`);
      const data = response.data;

      if (data.success) {
        setTransactions((prev) =>
          prev.filter((t) => t._id !== data.transaction._id),
        );
      } else {
        setError(data.message || "Failed to delete transaction");
      }
    } catch (error) {
      // Read the exact error message sent from your backend if available
      const serverMessage =
        error.response?.data?.message || "Error deleting transaction";
      setError(serverMessage);
      setLayoutError?.(error.message);
    } finally {
      setDeletingId(null);
    }
  }

  // Filter transactions
  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch = (t.title || t.category || "")
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesType = filterType === "all" || t.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-4 sm:space-y-6 md:space-y-8 w-full max-w-full">
      <Alert
        message={error}
        type="error"
        onClose={() => setError("")}
        autoClose={false}
      />
      <Alert
        message={success}
        type="success"
        onClose={() => setSuccess("")}
        autoClose={true}
      />

      {/* Header */}
      <div className="flex flex-col gap-2 sm:gap-0 sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
            Transactions
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Manage your income and expenses
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 bg-gray-50 px-3 py-1.5 rounded-lg w-fit">
          <span className="font-medium text-gray-700 text-sm">
            {transactions.length}
          </span>
          <span>total records</span>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-100 flex items-center gap-3">
          <div className="w-8 h-8 bg-emerald-50 rounded-lg flex items-center justify-center">
            <MdAdd className="text-emerald-600" size={18} />
          </div>
          <div>
            <h2 className="text-xs sm:text-sm font-semibold text-gray-900">
              Add New Transaction
            </h2>
            <p className="text-xs text-gray-500">
              Record your income or expense
            </p>
          </div>
        </div>

        <form className="p-4 sm:p-6" onSubmit={handleAddTransaction}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
            {/* Title */}
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-gray-600 uppercase tracking-wider">
                Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Salary"
                className="w-full bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 py-2.5 px-3.5 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-200 text-sm"
              />
            </div>

            {/* Amount */}
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-gray-600 uppercase tracking-wider">
                Amount
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium">
                  ₦
                </span>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 py-2.5 pl-8 pr-3.5 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-200 text-sm"
                />
              </div>
            </div>

            {/* Type */}
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-gray-600 uppercase tracking-wider">
                Type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 text-gray-900 py-2.5 px-3.5 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-200 text-sm appearance-none cursor-pointer"
              >
                <option value="">Select type</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>

            {/* Category */}
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-gray-600 uppercase tracking-wider">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 text-gray-900 py-2.5 px-3.5 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-200 text-sm appearance-none cursor-pointer"
              >
                <option value="">Select category</option>
                <option value="salary">Salary</option>
                <option value="food">Food & Dining</option>
                <option value="transport">Transport</option>
                <option value="utilities">Utilities</option>
                <option value="entertainment">Entertainment</option>
                <option value="health">Health</option>
                <option value="shopping">Shopping</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Submit Button */}
            <div className="flex items-end sm:col-span-2 lg:col-span-1">
              <LoadingButton
                type="submit"
                isLoading={isLoadingAdd}
                className="relative w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-2.5 px-6 rounded-lg sm:rounded-xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-emerald-500/20 active:scale-[0.98] shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 text-sm"
              >
                <MdAdd size={18} />
                <span className="hidden sm:inline">Add</span>
              </LoadingButton>
            </div>
          </div>
        </form>
      </div>

      {/* Transactions table */}
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Toolbar */}
        <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-100 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-xs sm:text-sm font-semibold text-gray-900 uppercase tracking-wider">
            History
          </h2>

          <div className="flex items-center gap-2 flex-col sm:flex-row">
            {/* Search */}
            <div className="relative w-full sm:w-auto">
              <MdSearch
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={16}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="w-full sm:w-48 bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 py-2 pl-9 pr-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm"
              />
            </div>

            {/* Filter */}
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full sm:w-auto bg-gray-50 border border-gray-200 text-gray-700 py-2 px-3 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 cursor-pointer"
            >
              <option value="all">All</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="p-3 sm:p-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                  Title
                </th>
                <th className="p-3 sm:p-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                  Category
                </th>
                <th className="p-3 sm:p-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                  Date
                </th>
                <th className="p-3 sm:p-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                  Amount
                </th>
                <th className="p-3 sm:p-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                  Type
                </th>
                <th className="p-3 sm:p-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap w-16">
                  <span className="sr-only">Delete</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-6 sm:p-10 lg:p-14 text-center">
                    <div className="inline-flex items-center justify-center w-12 sm:w-14 h-12 sm:h-14 rounded-full bg-gray-100 mb-3 sm:mb-4">
                      <svg
                        className="w-6 sm:w-7 h-6 sm:h-7 text-gray-400"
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
                    <p className="text-xs sm:text-sm font-medium text-gray-900 mb-1">
                      No transactions found
                    </p>
                    <p className="text-xs text-gray-500">
                      {searchQuery || filterType !== "all"
                        ? "Try adjusting your search or filter"
                        : "Add your first transaction above"}
                    </p>
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((t) => (
                  <tr
                    key={t._id}
                    className="hover:bg-gray-50/80 transition-colors duration-150 group"
                  >
                    <td className="p-3 sm:p-4 whitespace-nowrap">
                      <span className="text-xs sm:text-sm font-medium text-gray-900">
                        {t.title || "Untitled"}
                      </span>
                    </td>
                    <td className="p-3 sm:p-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2 sm:px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-600 capitalize">
                        {t.category || "-"}
                      </span>
                    </td>
                    <td className="p-3 sm:p-4 whitespace-nowrap">
                      <span className="text-xs sm:text-sm text-gray-500">
                        {t.date
                          ? new Date(t.date).toLocaleDateString("en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })
                          : "-"}
                      </span>
                    </td>
                    <td className="p-3 sm:p-4 whitespace-nowrap">
                      <span
                        className={`text-xs sm:text-sm font-bold tabular-nums ${
                          t.type === "income"
                            ? "text-emerald-600"
                            : "text-red-600"
                        }`}
                      >
                        {t.type === "income" ? "+" : "-"}₦
                        {Number(t.amount).toLocaleString()}
                      </span>
                    </td>
                    <td className="p-3 sm:p-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2 sm:px-2.5 py-1 rounded-full text-xs font-medium ${
                          t.type === "income"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-red-50 text-red-700"
                        }`}
                      >
                        {t.type}
                      </span>
                    </td>
                    <td className="p-3 sm:p-4 whitespace-nowrap">
                      <button
                        onClick={() => handleDelete(t._id)}
                        disabled={deletingId === t._id}
                        className="p-1.5 sm:p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-all duration-200 opacity-0 group-hover:opacity-100 focus:opacity-100 disabled:opacity-50"
                        aria-label="Delete transaction"
                      >
                        <MdClose size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default memo(Transactions);
