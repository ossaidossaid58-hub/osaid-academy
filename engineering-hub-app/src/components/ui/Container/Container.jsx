import clsx from "clsx";

export default function Container({
  children,
  className = "",
  size = "default",
}) {
  const sizes = {
    sm: "max-w-5xl",
    default: "max-w-7xl",
    lg: "max-w-[1440px]",
    full: "max-w-full",
  };

  return (
    <div
      className={clsx(
        "w-full mx-auto px-5 sm:px-6 lg:px-8 xl:px-10",
        sizes[size],
        className
      )}
    >
      {children}
    </div>
  );
}