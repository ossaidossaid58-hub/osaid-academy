const courses = [
  {
    title: "AutoCAD",
    progress: 68,
  },
  {
    title: "Revit",
    progress: 35,
  },
  {
    title: "ETABS",
    progress: 92,
  },
];

export default function MyCourses() {
  return (
    <section>

      <div className="mb-8 flex items-center justify-between">

        <h2 className="text-3xl font-black text-white">
          كورساتي
        </h2>

        <button className="text-cyan-400">
          عرض الكل
        </button>

      </div>

      <div className="space-y-6">

        {courses.map((course) => (

          <div
            key={course.title}
            className="
              rounded-[28px]
              border
              border-white/10
              bg-[#0B1225]
              p-6
            "
          >

            <div className="flex items-center justify-between">

              <div>

                <h3 className="text-2xl font-bold text-white">
                  {course.title}
                </h3>

                <p className="mt-2 text-slate-400">
                  نسبة الإنجاز {course.progress}%
                </p>

              </div>

              <button
                className="
                  rounded-xl
                  bg-cyan-500
                  px-5
                  py-3
                  text-white
                "
              >
                متابعة
              </button>

            </div>

            <div className="mt-6 h-2 rounded-full bg-white/10">

              <div
                className="h-full rounded-full bg-cyan-500"
                style={{
                  width: `${course.progress}%`,
                }}
              />

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}