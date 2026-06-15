import { memo } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { MdNotificationsNone } from "react-icons/md";

function Header({ setSidebarOpen }) {
  return (
    <header className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-white border-b border-gray-100">
      {/* Left: Hamburger + Title */}
      <div className="flex items-center gap-3">
        <button
          className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
          onClick={() => setSidebarOpen(true)}
        >
          <GiHamburgerMenu className="text-gray-600" size={18} />
        </button>
        <h2 className="text-sm font-medium text-gray-500 lg:hidden">
          BudgetApp
        </h2>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Notification */}
        <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
          <MdNotificationsNone className="text-gray-500" size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
        </button>

        {/* Profile */}
        <div className="flex items-center gap-2.5 pl-2 border-l border-gray-100">
          <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
            <span className="text-emerald-700 font-semibold text-xs">AU</span>
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-gray-900">User</p>
            <p className="text-xs text-gray-500">Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default memo(Header);
