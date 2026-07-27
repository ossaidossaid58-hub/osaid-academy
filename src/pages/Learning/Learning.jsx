import VideoPlayer from "./VideoPlayer";
import LessonSidebar from "./LessonSidebar";
import LessonTabs from "./LessonTabs";
import ProgressBar from "./ProgressBar";

export default function Learning() {
  return (
    <main className="min-h-screen bg-[#050816]">

      <ProgressBar />

      <div className="grid lg:grid-cols-[1fr_420px]">

        <div className="min-w-0">

          <VideoPlayer />

          <LessonTabs />

        </div>

        <LessonSidebar />

      </div>

    </main>
  );
}