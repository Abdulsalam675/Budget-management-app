import { memo, useMemo, useState } from "react";
import Card from "../components/Card";
import PieChart from "../components/PieChart";
import BarChart from "../components/BarChart";
import RecentTransactionsCard from "../components/RecentTransactionsCard";
import { useOutletContext } from "react-router-dom";
import { SkeletonCard, SkeletonChart } from "../components/Skeleton";

function Dashboard() {
  const { transactions } = useOutletContext();
  const [isLoadingCharts, setIsLoadingCharts] = useState(false);

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const balance = income - expense;

  const expenseData = useMemo(() => {
    const grouped = {};
    transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        const cat = t.category || "Other";
        grouped[cat] = (grouped[cat] || 0) + Number(t.amount);
      });

    return Object.entries(grouped).map(([name, value]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      value,
    }));
  }, [transactions]);

  const incomeData = useMemo(() => {
    const grouped = {};
    transactions
      .filter((t) => t.type === "income")
      .forEach((t) => {
        const cat = t.category || "Other";
        grouped[cat] = (grouped[cat] || 0) + Number(t.amount);
      });

    return Object.entries(grouped).map(([name, value]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      value,
    }));
  }, [transactions]);

  return (
    <div className="space-y-4 sm:space-y-6 md:space-y-8 w-full max-w-full">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:gap-0 sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
            Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Overview of your finances
          </p>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="w-full bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 shadow-sm border border-gray-100">
        <div className="flex flex-col gap-3 sm:gap-4 md:gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 md:gap-5">
            <Card title="Balance" value={balance} type="balance" />
            <Card title="Income" value={income} type="income" />
            <Card title="Expenses" value={expense} type="expense" />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
        {isLoadingCharts ? (
          <>
            <SkeletonChart />
            <SkeletonChart />
          </>
        ) : (
          <>
            {/* Income Bar Chart */}
            <BarChart
              data={incomeData}
              total={income}
              title="Income Sources"
              subtitle="Where your money comes from"
            />

            {/* Expense Pie Chart */}
            <PieChart
              data={expenseData}
              total={expense}
              title="Spending Breakdown"
              subtitle="Where your money goes"
              centerLabel="Total Spent"
            />
          </>
        )}
      </div>

      {/* Recent transactions */}
      <RecentTransactionsCard transactions={transactions} />
    </div>
  );
}

export default memo(Dashboard);
