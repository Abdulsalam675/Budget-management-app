import { memo, useState } from "react";
import {
  MdPerson,
  MdEmail,
  MdCalendarToday,
  MdSave,
  MdLock,
  MdLogout,
  MdShield,
  MdAttachMoney,
  MdTrackChanges,
  MdNotificationsActive,
} from "react-icons/md";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user, onLogout } = useAuth();

  // Standard budget application preferences state variables
  const [currency, setCurrency] = useState("USD");
  const [monthlyGoal, setMonthlyGoal] = useState("2500");
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="space-y-6 md:space-y-8 w-full max-w-5xl mx-auto pb-12">
      {/* 1. Header Navigation Control Area */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
            Account Settings
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Manage your personal data, currency preferences, and security
            limits.
          </p>
        </div>
        <button
          onClick={onLogout}
          className="inline-flex items-center gap-2 text-xs sm:text-sm text-red-600 hover:text-red-700 font-semibold transition-colors px-3 py-2 rounded-xl hover:bg-red-50"
        >
          <MdLogout size={18} />
          <span className="hidden sm:inline">Sign Out</span>
        </button>
      </div>

      {/* 2. Brand Identity Identity Card Component */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="h-24 sm:h-32 bg-gradient-to-r from-emerald-500 to-teal-600 relative">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        </div>
        <div className="px-4 sm:px-8 pb-6 relative">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-10 sm:-mt-14 mb-4">
            <div className="w-20 sm:w-28 h-20 sm:h-28 rounded-2xl bg-white p-1 shadow-md">
              <div className="w-full h-full rounded-xl bg-emerald-500 flex items-center justify-center text-white text-2xl sm:text-4xl font-bold">
                {user?.firstName ? user.firstName[0].toUpperCase() : "U"}
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-xl font-bold text-gray-900 truncate">
                {user?.firstName || "User"} {user?.lastName || "Name"}
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 flex items-center gap-1.5 mt-1">
                <MdEmail size={16} className="text-gray-400" />
                {user?.email || "user@example.com"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 text-xs text-gray-600 pt-2">
            <span className="inline-flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-100">
              <MdCalendarToday size={14} className="text-emerald-600" />
              Member since Jan 2024
            </span>
            <span className="inline-flex items-center gap-1.5 bg-emerald-50/50 px-3 py-1.5 rounded-xl border border-emerald-100 text-emerald-700 font-medium">
              <MdShield size={14} className="text-emerald-600" />
              Verified Profile
            </span>
          </div>
        </div>
      </div>

      {/* 3. Main Multi-Column Split Setting Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Double-Column Side: Input Alterations Forms */}
        <div className="lg:col-span-2 space-y-6">
          {/* Form Card 1: Core User Metadata Profile */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">
                Personal Information
              </h3>
            </div>
            <form
              className="p-6 space-y-4"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-gray-500 uppercase">
                    First Name
                  </label>
                  <div className="relative">
                    <MdPerson className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      defaultValue={user?.firstName || ""}
                      className="w-full bg-gray-50 border border-gray-200 text-gray-900 py-2.5 pl-11 pr-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-gray-500 uppercase">
                    Last Name
                  </label>
                  <div className="relative">
                    <MdPerson className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      defaultValue={user?.lastName || ""}
                      className="w-full bg-gray-50 border border-gray-200 text-gray-900 py-2.5 pl-11 pr-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-emerald-600 text-white font-medium px-4 py-2.5 rounded-xl text-sm hover:bg-emerald-700 shadow-sm shadow-emerald-600/10 transition-all"
                >
                  <MdSave size={18} />
                  Save Changes
                </button>
              </div>
            </form>
          </div>

          {/* Form Card 2: Safe Shield Security Access Updates */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">
                Security Settings
              </h3>
            </div>
            <form
              className="p-6 space-y-4"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-gray-500 uppercase">
                  Update Password
                </label>
                <div className="relative">
                  <MdLock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full bg-gray-50 border border-gray-200 text-gray-900 py-2.5 pl-11 pr-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm"
                  />
                </div>
              </div>
              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 border border-gray-200 bg-white text-gray-700 font-semibold px-4 py-2.5 rounded-xl text-sm hover:bg-gray-50 transition-all"
                >
                  Update Security
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Single-Column Side: Budget Parameters Configuration Controls */}
        <div className="space-y-6">
          {/* Card Module 3: Advanced FinTech App Parameters Customizer */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-5">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider border-b border-gray-50 pb-2">
              Financial Preferences
            </h3>

            {/* Application Currency Selector */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-gray-500 uppercase flex items-center gap-1">
                <MdAttachMoney size={14} className="text-emerald-600" /> Primary
                Currency
              </label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 text-gray-900 py-2.5 px-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm"
              >
                <option value="USD">USD ($) - US Dollar</option>
                <option value="EUR">EUR (€) - Euro</option>
                <option value="GBP">GBP (£) - British Pound</option>
                <option value="NGN">NGN (₦) - Nigerian Naira</option>
              </select>
            </div>

            {/* Target Monthly Expenditure Maximum Input */}
            {/* Target Monthly Expenditure Maximum Input */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-gray-500 uppercase flex items-center gap-1">
                <MdTrackChanges size={14} className="text-emerald-600" />{" "}
                Monthly Spending Cap
              </label>
              <input
                type="number"
                value={monthlyGoal}
                onChange={(e) => setMonthlyGoal(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 text-gray-900 py-2.5 px-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm"
              />
              <p className="text-[11px] text-gray-400">
                Used to benchmark limits across analytics dashboards.
              </p>
            </div>
          </div>

          {/* Card Module 4: Smart Alert Notification Toggle */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider border-b border-gray-50 pb-2">
              System Warnings
            </h3>
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-2.5">
                <MdNotificationsActive
                  size={20}
                  className="text-emerald-600 mt-0.5"
                />
                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    Over-Budget Limits
                  </p>
                  <p className="text-xs text-gray-400">
                    Alert me when spending exceeds 85%.
                  </p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={notifications}
                onChange={(e) => setNotifications(e.target.checked)}
                className="w-4 h-4 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(Profile);
