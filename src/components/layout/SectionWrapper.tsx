import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  hasBorder?: boolean;
}

export default function SectionWrapper({
  id,
  children,
  className,
  hasBorder = true,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-14 sm:py-16 lg:py-24",
        hasBorder && "border-b border-outline-variant/30",
        className
      )}
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">{children}</div>
    </section>
  );
}
