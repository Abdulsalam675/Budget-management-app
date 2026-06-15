import { memo, useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { Outlet } from "react-router-dom";
import Alert from "../components/Alert";
import { SkeletonTable } from "../components/Skeleton";
import { useAuth } from "../context/AuthContext"; // 1. Import Auth Context
import api from "../api/axios"; // 2. Import Axios Instance

function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // 3. Get the access token directly from React State, not localStorage
  const { accessToken } = useAuth();

  useEffect(() => {
    async function getTransactions() {
      try {
        setIsLoading(true);
        // 4. Use your configured Axios instance and let the interceptor handle the Bearer header
        const response = await api.get("/transactions");
        const data = response.data;

        setTransactions(data.transactions || []);
      } catch (err) {
        // 5. Safely catch backend validation/auth error messages
        const serverMessage = err.response?.data?.message;
        setError(
          serverMessage || "Failed to load transactions. Please try again.",
        );
      } finally {
        setIsLoading(false);
      }
    }

    // 6. Only fetch if we have a valid access token in memory
    if (accessToken) {
      getTransactions();
    }
  }, [accessToken]); // 7. Dependency array tracks the React token state

  return (
    <div className="w-full flex h-screen bg-gray-50 overflow-hidden">
      <Alert
        message={error}
        type="error"
        onClose={() => setError("")}
        autoClose={false}
      />

      {/* Sidebar */}
      <Sidebar isSidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <Header setSidebarOpen={setSidebarOpen} />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-3 sm:p-4 md:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {isLoading ? (
              <SkeletonTable />
            ) : (
              <Outlet
                context={{
                  transactions,
                  setTransactions,
                  setError,
                }}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default memo(DashboardLayout);
