import { motion } from "framer-motion";
import {
  Download,
  HardDrive,
  Monitor,
  ArrowLeft,
  Search,
} from "lucide-react";

const softwares = [
  {
    name: "AutoCAD 2026",
    version: "v2026",
    size: "3.8 GB",
    os: "Windows",
    downloads: "18K",
    color: "from-red-500 to-red-700",
  },
  {
    name: "Revit 2026",
    version: "v2026",
    size: "5.2 GB",
    os: "Windows",
    downloads: "11K",
    color: "from-blue-500 to-indigo-700",
  },
  {
    name: "ETABS 22",
    version: "v22",
    size: "1.2 GB",
    os: "Windows",
    downloads: "9K",
    color: "from-cyan-500 to-blue-600",
  },
  {
    name: "SAFE 22",
    version: "v22",
    size: "890 MB",
    os: "Windows",
    downloads: "7K",
    color: "from-sky-500 to-cyan-600",
  },
];

export default function SoftwareLibrary() {
  return (
    <section className="relative py-28">

      <div className="mx-auto max-w-7xl px-6">

        {/* Header */}

        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">

          <div>

            <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-5 py-2 text-cyan-300">
              مكتبة البرامج
            </span>

            <h2 className="mt-6 text-5xl font-black text-white">
              البرامج الهندسية
            </h2>

            <p className="mt-4 max-w-2xl text-slate-400">
              حمل أحدث الإصدارات مع شرح التثبيت والتفعيل والتحديثات.
            </p>

          </div>

          {/* Search */}

          <div className="relative w-full max-w-md">

            <Search
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />

            <input
              placeholder="ابحث عن برنامج..."
              className="
                w-full
                rounded-2xl
                border
                border-white/10
                bg-white/5
                py-4
                pr-12
                pl-5
                text-white
                outline-none
                backdrop-blur-xl
                placeholder:text-slate-500
                focus:border-cyan-400/30
              "
            />

          </div>

        </div>

        {/* Filter */}

        <div className="mt-10 flex flex-wrap gap-3">

          {["الكل", "Windows", "Mac", "Android"].map((item) => (

            <button
              key={item}
              className="
                rounded-xl
                border
                border-white/10
                bg-white/5
                px-5
                py-2.5
                text-slate-300
                transition
                hover:border-cyan-400/30
                hover:bg-cyan-500/10
              "
            >
              {item}
            </button>

          ))}

        </div>

        {/* Grid */}

        <div className="mt-16 grid gap-8 lg:grid-cols-2">

          {softwares.map((item, index) => (

            <motion.div
              key={item.name}
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: index * .08,
              }}
              whileHover={{
                y: -8,
              }}
              className="
                rounded-[30px]
                border
                border-white/10
                bg-white/5
                p-7
                backdrop-blur-xl
              "
            >

              <div className="flex items-start justify-between">

                <div>

                  <div
                    className={`
                      mb-5
                      flex
                      h-16
                      w-16
                      items-center
                      justify-center
                      rounded-2xl
                      bg-gradient-to-br
                      ${item.color}
                      text-2xl
                      font-black
                      text-white
                    `}
                  >
                    {item.name[0]}
                  </div>

                  <h3 className="text-2xl font-bold text-white">

                    {item.name}

                  </h3>

                  <p className="mt-2 text-slate-400">

                    الإصدار {item.version}

                  </p>

                </div>

                <span className="rounded-full bg-cyan-500/10 px-4 py-2 text-cyan-300">
                  {item.downloads}
                </span>

              </div>

              <div className="mt-8 grid grid-cols-2 gap-5">

                <div className="rounded-2xl bg-white/5 p-4">

                  <HardDrive
                    size={18}
                    className="text-cyan-400"
                  />

                  <p className="mt-3 text-slate-400">
                    الحجم
                  </p>

                  <h4 className="mt-1 text-white">

                    {item.size}

                  </h4>

                </div>

                <div className="rounded-2xl bg-white/5 p-4">

                  <Monitor
                    size={18}
                    className="text-cyan-400"
                  />

                  <p className="mt-3 text-slate-400">

                    النظام

                  </p>

                  <h4 className="mt-1 text-white">

                    {item.os}

                  </h4>

                </div>

              </div>

              <div className="mt-8 flex gap-4">

                <button
                  className="
                    flex-1
                    rounded-2xl
                    bg-gradient-to-r
                    from-cyan-500
                    to-blue-600
                    py-3
                    font-semibold
                    text-white
                    transition
                    hover:scale-[1.02]
                  "
                >
                  <span className="flex items-center justify-center gap-2">

                    <Download size={18} />

                    تحميل

                  </span>

                </button>

                <button
                  className="
                    flex
                    items-center
                    justify-center
                    rounded-2xl
                    border
                    border-white/10
                    px-6
                    text-white
                    transition
                    hover:border-cyan-400/30
                  "
                >
                  <ArrowLeft size={18} />
                </button>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}