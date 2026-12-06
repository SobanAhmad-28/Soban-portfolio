import { cn } from "@/lib/utils";

// Aceternity Bento Grid, recoloured to the site tokens: dark green-ink
// surfaces, hairline outline, amber accents only where passed in.
export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "mx-auto grid grid-cols-1 gap-4 md:auto-rows-[18rem] md:grid-cols-3",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "group/bento row-span-1 flex flex-col justify-between space-y-4 rounded-xl border border-outline-variant/40 bg-surface-container-low p-4 transition duration-200 hover:border-primary/60",
        className
      )}
    >
      {header}
      <div className="transition duration-200 group-hover/bento:translate-x-2">
        {icon}
        <div className="mt-2 mb-2 font-display font-bold text-on-surface">
          {title}
        </div>
        <div className="font-sans text-xs font-normal text-on-surface-variant">
          {description}
        </div>
      </div>
    </div>
  );
};
