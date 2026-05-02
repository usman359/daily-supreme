import Link from "next/link";
import { geistSans } from "@/lib/fonts";
import { site, brandColors } from "@/lib/site";

function formatDateUr() {
  return new Intl.DateTimeFormat("ur-PK", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
}

export function LogoBlock() {
  return (
    <div className="border-b border-border bg-white py-6 text-center">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-center gap-2">
          <div
            className="rounded-sm px-4 py-2 text-lg font-semibold tracking-tight text-white sm:text-xl"
            style={{ backgroundColor: brandColors.red }}
          >
            <span className={`${geistSans.className} lowercase`}>
              {site.wordmarkEn}
            </span>
          </div>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
            {site.wordmarkUr}
          </h1>
          <p
            className={`${geistSans.className} text-xs font-medium uppercase tracking-widest text-muted-foreground`}
            suppressHydrationWarning
          >
            {formatDateUr()}
          </p>
          <div className="mt-1 flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-foreground">
              آج کا اخبار
            </Link>
            <Link href="#" className="hover:text-foreground">
              اشتہارات
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
