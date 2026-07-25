function Courses() {
  return (
    <section className="py-20 bg-slate-950 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-10">
          أشهر الكورسات
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-slate-800 p-6 rounded-xl">AutoCAD</div>
          <div className="bg-slate-800 p-6 rounded-xl">Revit</div>
          <div className="bg-slate-800 p-6 rounded-xl">ETABS</div>
        </div>
      </div>
    </section>
  );
}

export default Courses;