import Image from "next/image";
import Link from "next/link";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { fourUpStories } from "@/lib/portal-content";
import { PortalShell } from "./portal-shell";

export function SectionFourUp() {
  return (
    <PortalShell className="border-b border-border py-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {fourUpStories.map((s) => (
          <Card key={s.id} className="gap-0 overflow-hidden p-0 shadow-none ring-0">
            <AspectRatio ratio={16 / 9}>
              <div className="relative size-full bg-muted">
                <Link href={s.href} className="absolute inset-0 block">
                  {s.image ? (
                    <Image
                      src={s.image}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 50vw, 25vw"
                    />
                  ) : null}
                </Link>
              </div>
            </AspectRatio>
            <div className="p-3 text-start">
              <Link
                href={s.href}
                className="text-sm font-bold leading-snug hover:underline sm:text-base"
              >
                {s.title}
              </Link>
            </div>
          </Card>
        ))}
      </div>
      <Separator className="mt-8" />
    </PortalShell>
  );
}
