import { motion } from "framer-motion";
import Card from "@/components/ui/Card/Card";
import { programs } from "./heroData";

export default function HeroPrograms() {
  return (
    <div className="grid grid-cols-2 gap-8 lg:grid-cols-2">
      {programs.map((item, index) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: index * 0.08,
          }}
        >
          <Card className="h-48 rounded-3xl">
            <div
              className={`mb-6 h-14 w-14 rounded-2xl bg-gradient-to-br ${item.color}`}
            />

            <h3 className="text-lg font-bold">
              {item.title}
            </h3>

            <p className="mt-2 text-slate-400">
              {item.level}
            </p><p className="mt-4 text-sm text-slate-500">
أكثر من 1200 طالب
</p>

<div className="mt-8 h-1 w-full rounded-full bg-slate-800">
    <div className="h-full w-3/4 rounded-full bg-cyan-400" />
</div>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}