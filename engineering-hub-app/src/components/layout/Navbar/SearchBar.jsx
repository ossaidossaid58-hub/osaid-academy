import { motion } from "framer-motion";
import { Bell, User } from "lucide-react";

export default function UserMenu() {
  return (
    <div className="hidden lg:flex items-center gap-3">

      <motion.button
        whileHover={{
          scale: 1.05,
        }}
        whileTap={{
          scale: .95,
        }}
        className="
          flex
          h-11
          w-11
          items-center
          justify-center
          rounded-2xl
          border
          border-white/10
          bg-white/5
          text-slate-300
          transition-all
          hover:border-cyan-400/30
          hover:text-cyan-300
        "
      >
        <Bell size={18} />
      </motion.button>

      <motion.button
        whileHover={{
          scale: 1.05,
        }}
        whileTap={{
          scale: .95,
        }}
        className="
          flex
          items-center
          gap-3
          rounded-2xl
          border
          border-white/10
          bg-white/5
          px-4
          py-2.5
          transition-all
          hover:border-cyan-400/30
        "
      >
        <div
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-xl
            bg-gradient-to-br
            from-cyan-400
            to-blue-600
          "
        >
          <User
            size={18}
            className="text-white"
          />
        </div>

        <div className="text-right">
          <h4 className="text-sm font-semibold text-white">
            حسابي
          </h4>

          <p className="text-xs text-slate-400">
            لوحة التحكم
          </p>
        </div>
      </motion.button>

    </div>
  );
}