import { cn } from "@/lib/utils";

export function SectionHeading({
  index,
  eyebrow,
  title,
  className,
  tone = "light",
}: {
  index: string;
  eyebrow: string;
  title: string;
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <div className={cn("reveal", className)}>
      <p
        className={cn(
          "flex items-center gap-4 text-[0.72rem] font-medium uppercase tracking-[0.28em]",
          tone === "dark" ? "text-rose" : "text-rose-deep",
        )}
      >
        <span>{index}</span>
        <span className="h-px w-10 bg-current opacity-60" aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2 className="mt-5 font-display text-4xl leading-[1.08] font-medium text-balance sm:text-5xl lg:text-6xl">
        {title}
      </h2>
    </div>
  );
}

export function ToAdd({ children = "To be added" }: { children?: string }) {
  return <span className="text-muted-foreground italic">{children}</span>;
}
