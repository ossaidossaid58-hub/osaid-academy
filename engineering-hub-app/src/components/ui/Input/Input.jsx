import clsx from "clsx";

export default function Input({
  label,
  error,
  icon: Icon,
  className,
  ...props
}) {
  return (
    <div className="space-y-2">

      {label && (
        <label className="text-sm font-medium text-slate-300">
          {label}
        </label>
      )}

      <div className="relative">

        {Icon && (
          <Icon
            size={18}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
          />
        )}

        <input
          className={clsx(
            `
            h-14
            w-full
            rounded-2xl
            border
            border-white/10
            bg-[#0B1225]
            px-5
            text-white
            outline-none
            transition-all
            placeholder:text-slate-500
            focus:border-cyan-400
            focus:ring-4
            focus:ring-cyan-500/10
            `,
            Icon && "pr-12",
            error && "border-red-500",
            className
          )}
          {...props}
        />

      </div>

      {error && (
        <p className="text-sm text-red-400">
          {error}
        </p>
      )}

    </div>
  );
}