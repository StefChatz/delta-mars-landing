export const SphereMask = ({
  reverse = false,
  className = "",
  color = "#3b82f6",
  borderColor = "#e5e7eb",
  backgroundColor = "#ffffff",
}: {
  reverse?: boolean;
  className?: string;
  color?: string;
  borderColor?: string;
  backgroundColor?: string;
}) => {
  // Simple class merging without external dependencies
  const baseClasses = [
    "pointer-events-none relative -z-[2] mx-auto h-[50rem] overflow-hidden",
    "[mask-image:radial-gradient(ellipse_at_center_center,#000,transparent_50%)]",
    reverse ? "my-[-22rem] rotate-180 md:mt-[-30rem]" : "my-[-18.8rem]",
    "before:absolute before:inset-0 before:h-full before:w-full before:opacity-40",
    "after:absolute after:-left-1/2 after:top-1/2 after:aspect-[1/0.7] after:w-[200%] after:rounded-[50%] after:border-t",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={baseClasses}
      style={
        {
          "--color": color,
          "--border": borderColor,
          "--background": backgroundColor,
        } as React.CSSProperties
      }
    >
      <style jsx>{`
        div::before {
          background-image: radial-gradient(
            circle at bottom center,
            ${color},
            transparent 70%
          );
        }
        div::after {
          border-color: ${borderColor};
          background-color: ${backgroundColor};
        }
      `}</style>
    </div>
  );
};
