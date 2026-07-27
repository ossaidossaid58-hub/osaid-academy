import {
  Play,
  Maximize,
  Settings,
  Volume2,
  SkipBack,
  SkipForward,
} from "lucide-react";

export default function VideoPlayer() {
  return (
    <section>

      <div
        className="
          relative
          aspect-video
          bg-black
        "
      >

        <div
          className="
            absolute
            inset-0
            flex
            items-center
            justify-center
          "
        >

          <button
            className="
              flex
              h-24
              w-24
              items-center
              justify-center
              rounded-full
              bg-white/15
              backdrop-blur-xl
              transition
              hover:scale-110
            "
          >

            <Play
              size={40}
              className="text-white"
            />

          </button>

        </div>

        {/* Controls */}

        <div
          className="
            absolute
            bottom-0
            left-0
            right-0
            bg-gradient-to-t
            from-black/90
            to-transparent
            p-6
          "
        >

          <div className="mb-5 h-2 rounded-full bg-white/20">

            <div className="h-full w-[35%] rounded-full bg-cyan-400" />

          </div>

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-4">

              <SkipBack className="text-white"/>

              <Play className="text-white"/>

              <SkipForward className="text-white"/>

              <Volume2 className="text-white"/>

            </div>

            <div className="flex items-center gap-4">

              <Settings className="text-white"/>

              <Maximize className="text-white"/>

            </div>

          </div>

        </div>

      </div>

      <div className="border-b border-white/10 p-8">

        <h1 className="text-3xl font-black text-white">

          الدرس الأول - التعرف على واجهة AutoCAD

        </h1>

        <p className="mt-3 text-slate-400">

          الفصل الأول • مدة الدرس 14 دقيقة

        </p>

      </div>

    </section>
  );
}