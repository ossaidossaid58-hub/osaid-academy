import DashboardStats from "./DashboardStats";
import RevenueChart from "./RevenueChart";
import RecentSales from "./RecentSales";
import TopCourses from "./TopCourses";
import ActivityFeed from "./ActivityFeed";

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-[#050816]">

      <div className="mx-auto max-w-7xl p-8">

        <h1 className="text-5xl font-black text-white">

          لوحة التحكم

        </h1>

        <DashboardStats />

        <div className="mt-10 grid gap-8 xl:grid-cols-3">

          <div className="xl:col-span-2">

            <RevenueChart />

          </div>

          <RecentSales />

        </div>

        <div className="mt-10 grid gap-8 xl:grid-cols-2">

          <TopCourses />

          <ActivityFeed />

        </div>

      </div>

    </main>
  );
}