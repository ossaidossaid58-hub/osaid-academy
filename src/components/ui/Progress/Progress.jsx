import clsx from "clsx";

export default function Progress({
  value = 0,
  className,
}) {
  return (
    <div
      className={clsx(
        "h-3 rounded-full bg-white/10 overflow-hidden",
        className
      )}
    >
      <div
        className="
          h-full
          rounded-full
          bg-gradient-to-r
          from-cyan-400
          to-blue-500
          transition-all
          duration-500
        "
        style={{
          width: `${value}%`,
        }}
      />
    </div>
  );
}