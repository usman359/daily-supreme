import { cn } from "@/lib/utils";

export function PortalShell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-7xl bg-white px-4 sm:px-6",
        className
      )}
    >
      {children}
    </div>
  );
}
