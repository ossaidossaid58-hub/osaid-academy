import { motion } from "framer-motion";

function Navbar() {
  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-[#081B33]/70 border-b border-cyan-500/20"
    >
      <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">

        <div>
          <h1 className="text-2xl font-bold text-cyan-400">
            Engineering Hub
          </h1>

          <p className="text-xs text-gray-400">
            by Ossaid Alrawi
          </p>
        </div>

        <ul className="hidden lg:flex gap-8 text-gray-200">

          <li className="hover:text-cyan-400 cursor-pointer transition">
            الرئيسية
          </li>

          <li className="hover:text-cyan-400 cursor-pointer transition">
            الكورسات
          </li>

          <li className="hover:text-cyan-400 cursor-pointer transition">
            الخدمات
          </li>

          <li className="hover:text-cyan-400 cursor-pointer transition">
            من نحن
          </li>

          <li className="hover:text-cyan-400 cursor-pointer transition">
            تواصل معنا
          </li>

        </ul>

        <button className="bg-cyan-500 hover:bg-cyan-600 transition px-6 py-3 rounded-xl font-bold">
          تسجيل الدخول
        </button>

      </div>
    </motion.nav>
  );
}

export default Navbar;