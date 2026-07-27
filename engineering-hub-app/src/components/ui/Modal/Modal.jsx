import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

export default function Modal({
  open,
  onClose,
  children,
}) {
  return (
    <AnimatePresence>

      {open && (

        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >

          <motion.div
            initial={{
              scale: .9,
              opacity:0,
              y:40,
            }}
            animate={{
              scale:1,
              opacity:1,
              y:0,
            }}
            exit={{
              scale:.95,
              opacity:0,
            }}
            transition={{
              duration:.25
            }}
            onClick={(e)=>e.stopPropagation()}
            className="
              relative
              w-full
              max-w-2xl
              overflow-hidden
              rounded-[32px]
              border
              border-white/10
              bg-[#08101f]
            "
          >

            <button
              onClick={onClose}
              className="
                absolute
                left-5
                top-5
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-xl
                bg-white/5
                transition
                hover:bg-red-500
              "
            >

              <X size={18}/>

            </button>

            {children}

          </motion.div>

        </motion.div>

      )}

    </AnimatePresence>
  );
}