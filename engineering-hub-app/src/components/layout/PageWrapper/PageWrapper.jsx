import { motion } from "framer-motion";

export default function PageWrapper({
  children,
}) {
  return (
    <motion.main
      initial={{
        opacity: 0,
        y: 30,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
      }}
      transition={{
        duration: .5,
      }}
      className="min-h-screen overflow-hidden"
    >
      {children}
    </motion.main>
  );
}