import Image from "next/image";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cardGrid12, opinions, topNewsRow } from "@/lib/portal-content";
import { PortalShell } from "./portal-shell";

function PlayOverlay() {
  return (
    <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/35">
      <span className="flex size-12 items-center justify-center rounded-full bg-white/90 text-zinc-900">
        <svg viewBox="0 0 24 24" className="ms-0.5 size-6" aria-hidden>
          <path fill="currentColor" d="M8 5v14l11-7z" />
        </svg>
      </span>
    </span>
  );
}

export function OpinionsAndFeed() {
  return (
    <PortalShell className="border-b border-border py-8">
      <div className="grid gap-8 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <h3 className="border-b-2 border-foreground pb-2 text-start text-xl font-bold">
            رائے
          </h3>
          <ul className="mt-4 space-y-0">
            {opinions.map((o, i) => (
              <li key={o.id}>
                {i > 0 ? <Separator className="my-3" /> : null}
                <Link
                  href={o.href}
                  className="flex gap-3 text-start hover:bg-muted/40"
                >
                  <Avatar className="size-11 shrink-0">
                    <AvatarImage
                      src={`https://picsum.photos/seed/${o.avatarSeed}/96/96`}
                      alt=""
                    />
                    <AvatarFallback>{o.author.slice(0, 1)}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="text-sm font-bold leading-snug">{o.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{o.author}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
        <div className="space-y-8 lg:col-span-9">
          <div className="grid gap-4 md:grid-cols-3">
            {topNewsRow.map((s) => (
              <Card
                key={s.id}
                className="gap-3 p-4 text-start shadow-none ring-1 ring-border"
                size="sm"
              >
                <div className="flex gap-3">
                  <div className="min-w-0 flex-1">
                    <Link
                      href={s.href}
                      className="text-sm font-bold leading-snug hover:underline"
                    >
                      {s.title}
                    </Link>
                  </div>
                  {s.image ? (
                    <div className="relative size-16 shrink-0 overflow-hidden bg-muted">
                      <Image
                        src={s.image}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </div>
                  ) : null}
                </div>
              </Card>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cardGrid12.map((s) => (
              <Card
                key={s.id}
                className="gap-0 overflow-hidden p-0 text-start shadow-none ring-1 ring-border"
              >
                <div className="relative aspect-video bg-muted">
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
                    {s.video ? <PlayOverlay /> : null}
                  </Link>
                </div>
                <div className="space-y-1 p-3">
                  <Link
                    href={s.href}
                    className="line-clamp-3 text-sm font-bold leading-snug hover:underline"
                  >
                    {s.title}
                  </Link>
                  {s.excerpt ? (
                    <p className="line-clamp-2 text-xs text-muted-foreground">
                      {s.excerpt}
                    </p>
                  ) : null}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
