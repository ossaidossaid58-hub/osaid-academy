import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import Logo from "./Logo";
import NavLinks from "./NavLinks";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Menu Button */}

      <button
        onClick={() => setOpen(true)}
        className="
          flex
          lg:hidden
          h-11
          w-11
          items-center
          justify-center
          rounded-2xl
          border
          border-white/10
          bg-white/5
          text-white
          transition
          hover:border-cyan-400/30
        "
      >
        <Menu size={22} />
      </button>

      <AnimatePresence>
        {open && (
          <>
            {/* Overlay */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="
                fixed
                inset-0
                z-40
                bg-black/60
                backdrop-blur-md
              "
            />

            {/* Drawer */}

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                type: "spring",
                stiffness: 280,
                damping: 28,
              }}
              className="
                fixed
                right-0
                top-0
                z-50
                flex
                h-screen
                w-[320px]
                max-w-[90vw]
                flex-col
                border-l
                border-white/10
                bg-[#050816]/95
                backdrop-blur-2xl
              "
            >
              {/* Header */}

              <div
                className="
                  flex
                  items-center
                  justify-between
                  border-b
                  border-white/10
                  p-6
                "
              >
                <Logo />

                <button
                  onClick={() => setOpen(false)}
                  className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-xl
                    bg-white/5
                    text-white
                  "
                >
                  <X size={20} />
                </button>
              </div>

              {/* Navigation */}

              <div className="flex-1 overflow-y-auto p-6">

                <NavLinks
                  mobile
                  onClose={() => setOpen(false)}
                />

              </div>

              {/* Footer */}

              <div
                className="
                  border-t
                  border-white/10
                  p-6
                "
              >
                <button
                  className="
                    w-full
                    rounded-2xl
                    bg-gradient-to-r
                    from-cyan-400
                    to-blue-600
                    py-3
                    font-semibold
                    text-white
                    transition
                    hover:scale-[1.02]
                  "
                >
                  تسجيل الدخول
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}