import Image from "next/image";
import Link from "next/link";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { heroMain, heroSideList, images } from "@/lib/portal-content";
import { PortalShell } from "./portal-shell";

export function HeroSection() {
  return (
    <PortalShell className="border-b border-border py-6">
      <div className="grid gap-6 md:grid-cols-10 md:items-stretch">
        <div className="md:col-span-6 md:pe-4">
          <AspectRatio ratio={16 / 9}>
            <div className="relative size-full overflow-hidden bg-muted">
              <Link href={heroMain.href} className="absolute inset-0 block">
                <Image
                  src={images.hero}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 60vw"
                  priority
                />
              </Link>
            </div>
          </AspectRatio>
        </div>
        <div className="flex flex-col border-e-4 border-foreground pe-4 md:col-span-4">
          <Link href={heroMain.href} className="group text-start">
            <h2 className="text-xl font-bold leading-snug group-hover:underline sm:text-2xl">
              {heroMain.title}
            </h2>
          </Link>
          <ul className="mt-4 space-y-0">
            {heroSideList.map((item, i) => (
              <li key={item.id}>
                {i > 0 ? <Separator className="my-3" /> : null}
                <div className="flex flex-col gap-2 text-start sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                  <Link
                    href={item.href}
                    className="flex-1 text-sm font-semibold leading-relaxed hover:underline sm:text-base"
                  >
                    {item.title}
                  </Link>
                  {item.time ? (
                    <Badge
                      variant="secondary"
                      className="w-fit shrink-0 text-xs font-normal"
                    >
                      {item.time}
                    </Badge>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </PortalShell>
  );
}
