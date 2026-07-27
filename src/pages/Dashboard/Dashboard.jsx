import WelcomeCard from "./WelcomeCard";
import StatisticsCards from "./StatisticsCards";
import ContinueLearning from "./ContinueLearning";
import MyCourses from "./MyCourses";
import RecentActivity from "./RecentActivity";
import Certificates from "./Certificates";

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-[#050816]">

      <div className="mx-auto max-w-7xl px-6 py-12">

        <WelcomeCard />

        <StatisticsCards />

        <ContinueLearning />

        <div className="mt-10 grid gap-8 xl:grid-cols-3">

          <div className="xl:col-span-2">

            <MyCourses />

          </div>

          <div>

            <RecentActivity />

            <Certificates />

          </div>

        </div>

      </div>

    </main>
  );
}