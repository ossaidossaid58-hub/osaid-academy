import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import Logo from "./Logo";
import NavLinks from "./NavLinks";
import SearchBar from "./SearchBar";
import UserMenu from "./UserMenu";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{
        y: -80,
        opacity: 0,
      }}
      animate={{
        y: 0,
        opacity: 1,
      }}
      transition={{
        duration: 0.6,
      }}
      className={`
        fixed
        top-0
        left-0
        right-0
        z-50
        transition-all
        duration-300
        ${
          scrolled
            ? `
              border-b
              border-white/10
              bg-[#050816]/80
              backdrop-blur-2xl
              shadow-[0_8px_40px_rgba(0,0,0,.35)]
            `
            : `
              bg-transparent
            `
        }
      `}
    >
      <div
        className="
          mx-auto
          flex
          h-20
          max-w-7xl
          items-center
          justify-between
          px-6
          lg:px-10
        "
      >
        {/* Logo */}

        <Logo />

        {/* Desktop Navigation */}

        <div className="hidden lg:flex">
          <NavLinks />
        </div>

        {/* Right Side */}

        <div className="flex items-center gap-4">

          <SearchBar />

          <UserMenu />

          <MobileMenu />

        </div>
      </div>
    </motion.header>
  );
}