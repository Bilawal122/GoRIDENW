import { cn } from "@/lib/cn";

type SectionProps = {
  id?: string;
  as?: "section" | "div" | "header" | "footer";
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
  /** vertical padding scale */
  spacing?: "sm" | "md" | "lg" | "xl";
  bleed?: boolean;
};

const spacingClasses: Record<NonNullable<SectionProps["spacing"]>, string> = {
  sm: "py-12 md:py-16",
  md: "py-20 md:py-28",
  lg: "py-28 md:py-40",
  xl: "py-32 md:py-52",
};

export function Section({
  id,
  as = "section",
  className,
  containerClassName,
  children,
  spacing = "lg",
  bleed = false,
}: SectionProps) {
  const Tag = as;
  return (
    <Tag
      id={id}
      className={cn("relative w-full", spacingClasses[spacing], className)}
    >
      {bleed ? (
        children
      ) : (
        <div className={cn("container-page", containerClassName)}>{children}</div>
      )}
    </Tag>
  );
}
