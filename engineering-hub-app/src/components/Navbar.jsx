import { useState } from "react";
import { FaBars, FaTimes, FaUserCircle } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#081B33]/90 backdrop-blur-lg border-b border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

       {/* Logo */}
<div className="flex flex-col leading-tight cursor-pointer">
  <h1 className="text-3xl font-black tracking-wide">
    <span className="text-cyan-400">⚙</span>{" "}
    <span className="text-white">Engineering</span>{" "}
    <span className="text-cyan-400">Hub</span>
  </h1>

  <p className="text-sm text-gray-400 mt-1 font-medium">
    by <span className="text-cyan-300 font-semibold">Eng. Ossaid Alrawi</span>
  </p>
</div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-8 text-white font-medium">
          <a href="/">الرئيسية</a>
          <a href="/courses">الكورسات</a>
          <a href="/store">المتجر</a>
          <a href="/about">من نحن</a>
          <a href="/contact">تواصل معنا</a>
        </nav>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-4">
          <button className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 transition text-white">
            تسجيل الدخول
          </button>

          <FaUserCircle
            className="text-3xl text-cyan-400 cursor-pointer"
          />
        </div>

        {/* Mobile */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#102847] border-t border-cyan-500/20">
          <div className="flex flex-col p-6 gap-5 text-white">
            <a href="/">الرئيسية</a>
            <a href="/courses">الكورسات</a>
            <a href="/store">المتجر</a>
            <a href="/about">من نحن</a>
            <a href="/contact">تواصل معنا</a>

            <button className="mt-3 py-3 rounded-xl bg-cyan-500">
              تسجيل الدخول
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;