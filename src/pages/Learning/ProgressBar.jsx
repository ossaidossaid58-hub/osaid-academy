export default function ProgressBar() {
  return (
    <div className="border-b border-white/10 bg-[#09101f]">

      <div className="mx-auto max-w-7xl px-6 py-6">

        <div className="flex flex-wrap items-center justify-between gap-6">

          <div>

            <h2 className="text-xl font-bold text-white">

              AutoCAD Complete Course

            </h2>

            <p className="mt-2 text-slate-400">

              نسبة الإنجاز 35%

            </p>

          </div>

          <div className="w-80">

            <div className="h-3 rounded-full bg-white/10">

              <div className="h-full w-[35%] rounded-full bg-cyan-500"/>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}