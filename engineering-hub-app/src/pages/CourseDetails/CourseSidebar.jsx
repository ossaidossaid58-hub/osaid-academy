import {
  ShoppingCart,
  Download,
  Award,
  Globe,
} from "lucide-react";

export default function CourseSidebar() {
  return (
    <aside className="sticky top-28 h-fit">

      <div className="overflow-hidden rounded-[30px] border border-white/10 bg-[#0B1225]">

        <div className="h-56 bg-gradient-to-br from-cyan-500 to-blue-700" />

        <div className="p-8">

          <h2 className="text-5xl font-black text-cyan-400">

            $39

          </h2>

          <button className="mt-8 w-full rounded-2xl bg-cyan-500 py-4 font-bold text-white transition hover:bg-cyan-400">

            <span className="flex items-center justify-center gap-3">

              <ShoppingCart />

              اشترك الآن

            </span>

          </button>

          <button className="mt-4 w-full rounded-2xl border border-white/10 py-4 text-white">

            أضف إلى المفضلة

          </button>

          <div className="mt-10 space-y-5 text-slate-300">

            <div className="flex items-center gap-3">

              <Download size={18} />

              ملفات قابلة للتحميل

            </div>

            <div className="flex items-center gap-3">

              <Award size={18} />

              شهادة إتمام

            </div>

            <div className="flex items-center gap-3">

              <Globe size={18} />

              وصول مدى الحياة

            </div>

          </div>

        </div>

      </div>

    </aside>
  );
}