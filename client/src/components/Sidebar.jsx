import { memo } from "react";
import {
  MdClose,
  MdDashboard,
  MdReceiptLong,
  MdLogout,
  MdPerson,
  MdSmartToy,
  MdSettings,
} from "react-icons/md";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Sidebar({ isSidebarOpen, setSidebarOpen, user }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { onLogout } = useAuth();

  // Sidebar items
  const navItems = [
    { name: "Dashboard", url: "/dashboard", icon: <MdDashboard size={20} /> },
    {
      name: "Transactions",
      url: "/dashboard/transactions",
      icon: <MdReceiptLong size={20} />,
    },
    {
      name: "AI Advisor",
      url: "/dashboard/ai-advisor",
      icon: <MdSmartToy size={20} />,
      badge: "New",
    },
  ];

  const isActive = (path) => location.pathname === path;

  // Handle Logout
  function logout() {
    onLogout();
    navigate("/login");
  }

  return (
    <>
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div
        className={`fixed inset-y-0 left-0 z-50 h-screen bg-white w-64 shadow-xl transform transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 lg:static lg:z-auto flex flex-col border-r border-gray-100`}
      >
        {/* Logo Area */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-gray-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">B</span>
            </div>
            <span className="text-base font-semibold text-gray-900 tracking-tight">
              BudgetApp
            </span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <MdClose className="text-gray-500" size={20} />
          </button>
        </div>

        {/* Main Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const active = isActive(item.url);
            return (
              <Link
                to={item.url}
                key={item.name}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  active
                    ? "bg-emerald-50 text-emerald-700"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <span className={active ? "text-emerald-600" : "text-gray-400"}>
                  {item.icon}
                </span>
                <span className="flex-1">{item.name}</span>
                {item.badge && (
                  <span className="text-[10px] font-bold bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="p-4 border-t border-gray-100 space-y-3">
          <Link
            to="/dashboard/profile"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-gray-50 transition-colors group"
          >
            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-semibold text-sm">
              {user?.name?.[0] || "U"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {user?.name || "Profile"}
              </p>
              <p className="text-xs text-gray-500 truncate">View account</p>
            </div>
            <MdSettings
              size={16}
              className="text-gray-400 group-hover:text-gray-600"
            />
          </Link>

          {/* Logout */}
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-500 hover:bg-red-50 hover:text-red-600 transition-all duration-200"
          >
            <MdLogout size={18} />
            <span>Log out</span>
          </button>
        </div>
      </div>
    </>
  );
}

export default memo(Sidebar);
