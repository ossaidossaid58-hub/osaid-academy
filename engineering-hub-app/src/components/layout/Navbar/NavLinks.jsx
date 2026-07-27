import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { navLinks } from "./navbarData";

export default function NavLinks({ mobile = false, onClose }) {
  return (
    <nav
      className={
        mobile
          ? "flex flex-col gap-2"
          : "flex items-center gap-2"
      }
    >
      {navLinks.map((item) => {
        const Icon = item.icon;

        return (
          <NavLink
            key={item.id}
            to={item.path}
            onClick={onClose}
            className={({ isActive }) =>
              `
              group
              relative
              overflow-hidden
              rounded-2xl
              transition-all
              duration-300
              ${
                mobile
                  ? "w-full"
                  : ""
              }
              ${
                isActive
                  ? "bg-cyan-500/15"
                  : "hover:bg-white/5"
              }
            `
            }
          >
            {({ isActive }) => (
              <>
                <motion.div
                  whileHover={{
                    y: -2,
                  }}
                  whileTap={{
                    scale: 0.96,
                  }}
                  className="
                    flex
                    items-center
                    gap-3
                    px-5
                    py-3
                  "
                >
                  <Icon
                    size={18}
                    className={
                      isActive
                        ? "text-cyan-400"
                        : "text-slate-400 group-hover:text-cyan-300"
                    }
                  />

                  <span
                    className={`
                      text-sm
                      font-semibold
                      transition-colors
                      ${
                        isActive
                          ? "text-white"
                          : "text-slate-300 group-hover:text-white"
                      }
                    `}
                  >
                    {item.title}
                  </span>
                </motion.div>

                <motion.span
                  layoutId="navbar-indicator"
                  className={`
                    absolute
                    bottom-0
                    left-0
                    h-0.5
                    bg-gradient-to-r
                    from-cyan-400
                    to-blue-500
                    ${
                      isActive
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }
                    transition-all
                    duration-300
                  `}
                />
              </>
            )}
          </NavLink>
        );
      })}
    </nav>
  );
}