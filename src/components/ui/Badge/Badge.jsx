import clsx from "clsx";

export default function Badge({
  children,
  variant = "primary",
  className,
}) {

  const variants = {
    primary: "bg-cyan-500/10 text-cyan-300",
    success: "bg-green-500/10 text-green-300",
    warning: "bg-yellow-500/10 text-yellow-300",
    danger: "bg-red-500/10 text-red-300",
    purple: "bg-violet-500/10 text-violet-300",
  };

  return (
    <span
      className={clsx(
        `
        inline-flex
        items-center
        rounded-full
        px-4
        py-2
        text-sm
        font-medium
        `,
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}