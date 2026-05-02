import Image from "next/image";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { featuredPair, gridFive, gridFourPak } from "@/lib/portal-content";
import { PortalShell } from "./portal-shell";

function PlayCorner() {
  return (
    <span className="absolute bottom-2 start-2 flex size-9 items-center justify-center rounded-full bg-black/70 text-white">
      <svg viewBox="0 0 24 24" className="ms-0.5 size-4" aria-hidden>
        <path fill="currentColor" d="M8 5v14l11-7z" />
      </svg>
    </span>
  );
}

export function SectionDenseGrids() {
  return (
    <PortalShell className="border-b border-border py-8">
      <div className="grid gap-6 lg:grid-cols-12">
        <aside className="space-y-4 lg:col-span-3">
          {featuredPair.map((s) => (
            <Link key={s.id} href={s.href} className="group block text-start">
              <div className="relative aspect-[3/4] bg-muted sm:aspect-[4/5]">
                {s.image ? (
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    className="object-cover group-hover:opacity-95"
                    sizes="(max-width: 1024px) 100vw, 25vw"
                  />
                ) : null}
              </div>
              <h4 className="mt-2 text-base font-bold leading-snug group-hover:underline">
                {s.title}
              </h4>
              {s.excerpt ? (
                <p className="mt-1 text-sm text-muted-foreground">{s.excerpt}</p>
              ) : null}
            </Link>
          ))}
        </aside>
        <div className="space-y-8 lg:col-span-9">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {gridFive.map((s) => (
              <Card
                key={s.id}
                className="gap-0 overflow-hidden p-0 text-start shadow-none ring-1 ring-border"
              >
                <div className="relative aspect-[4/3] bg-muted">
                  <Link href={s.href} className="absolute inset-0 block">
                    {s.image ? (
                      <Image
                        src={s.image}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 50vw, 20vw"
                      />
                    ) : null}
                  </Link>
                </div>
                <div className="p-2">
                  <Link
                    href={s.href}
                    className="line-clamp-3 text-xs font-bold leading-snug hover:underline sm:text-sm"
                  >
                    {s.title}
                  </Link>
                </div>
              </Card>
            ))}
          </div>
          <div>
            <div className="flex flex-col items-start gap-1">
              <h3 className="text-2xl font-bold">پاکستان</h3>
              <Separator className="w-full" />
            </div>
            <div className="mt-4 grid gap-4 lg:grid-cols-3">
              {gridFourPak[0] ? (
                <Card className="gap-0 overflow-hidden p-0 shadow-none ring-1 ring-border">
                  <div className="relative aspect-video bg-muted">
                    <Link href={gridFourPak[0].href} className="absolute inset-0 block">
                      {gridFourPak[0].image ? (
                        <Image
                          src={gridFourPak[0].image}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="33vw"
                        />
                      ) : null}
                      {gridFourPak[0].video ? <PlayCorner /> : null}
                    </Link>
                  </div>
                  <div className="p-3">
                    <Link
                      href={gridFourPak[0].href}
                      className="text-sm font-bold hover:underline"
                    >
                      {gridFourPak[0].title}
                    </Link>
                  </div>
                </Card>
              ) : null}
              {gridFourPak[1] ? (
                <Card className="gap-0 overflow-hidden p-0 shadow-none ring-1 ring-border">
                  <div className="relative aspect-video bg-muted">
                    <Link href={gridFourPak[1].href} className="absolute inset-0 block">
                      {gridFourPak[1].image ? (
                        <Image
                          src={gridFourPak[1].image}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="33vw"
                        />
                      ) : null}
                    </Link>
                  </div>
                  <div className="p-3">
                    <Link
                      href={gridFourPak[1].href}
                      className="text-sm font-bold hover:underline"
                    >
                      {gridFourPak[1].title}
                    </Link>
                  </div>
                </Card>
              ) : null}
              {gridFourPak[2] ? (
                <Card className="gap-0 overflow-hidden p-0 shadow-none ring-1 ring-border lg:col-span-3">
                  <div className="relative aspect-[21/9] bg-muted lg:aspect-[24/9]">
                    <Link href={gridFourPak[2].href} className="absolute inset-0 block">
                      {gridFourPak[2].image ? (
                        <Image
                          src={gridFourPak[2].image}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="100vw"
                        />
                      ) : null}
                    </Link>
                  </div>
                  <div className="p-3">
                    <Link
                      href={gridFourPak[2].href}
                      className="text-sm font-bold hover:underline sm:text-base"
                    >
                      {gridFourPak[2].title}
                    </Link>
                  </div>
                </Card>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
