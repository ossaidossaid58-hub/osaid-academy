function Testimonials() {
  return (
    <section className="bg-[#081B33] py-24 text-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center">
          Student Reviews
        </h2>

        <p className="text-center text-gray-400 mt-5">
          آراء بعض طلاب منصة Engineering Hub
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-cyan-500/20 p-8">
            <h3 className="text-cyan-400 font-bold text-xl">
              أحمد علي
            </h3>

            <p className="text-gray-300 mt-4">
              أفضل منصة عربية لتعلم البرامج الهندسية.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-cyan-500/20 p-8">
            <h3 className="text-cyan-400 font-bold text-xl">
              محمد خالد
            </h3>

            <p className="text-gray-300 mt-4">
              المحتوى ممتاز وطريقة الشرح احترافية.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-cyan-500/20 p-8">
            <h3 className="text-cyan-400 font-bold text-xl">
              زينب حسن
            </h3>

            <p className="text-gray-300 mt-4">
              تعلمت AutoCAD و Revit خلال فترة قصيرة.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Testimonials;