import Image from "next/image";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  images,
  leadColumn,
  leadSubList,
  popularNews,
  specialNews,
} from "@/lib/portal-content";
import { PortalShell } from "./portal-shell";

const utilities = [
  { label: "سونے کے نرخ", image: images.utilGold, href: "#" },
  { label: "پٹرولیم قیمتیں", image: images.utilFuel, href: "#" },
  { label: "موسم", image: images.utilWeather, href: "#" },
  { label: "نماز کے اوقات", image: images.utilPrayer, href: "#" },
] as const;

export function SectionThreeColumns() {
  return (
    <PortalShell className="border-b border-border py-8">
      <div className="grid gap-8 lg:grid-cols-4">
        <aside className="space-y-6 lg:col-span-1">
          <div className="relative aspect-[4/5] overflow-hidden bg-muted">
            <Image
              src={images.promo}
              alt=""
              fill
              className="object-cover"
              sizes="280px"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            {utilities.map((u) => (
              <Card
                key={u.label}
                className="gap-2 p-3 text-center shadow-none ring-1 ring-border"
                size="sm"
              >
                <div className="relative mx-auto aspect-square w-12 overflow-hidden bg-muted">
                  <Image src={u.image} alt="" fill className="object-cover" sizes="48px" />
                </div>
                <Link href={u.href} className="text-xs font-semibold hover:underline">
                  {u.label}
                </Link>
              </Card>
            ))}
          </div>
          <div>
            <h3 className="mb-2 text-xl font-bold">مقبول خبریں</h3>
            <Link href={popularNews.href} className="group block text-start">
              <div className="relative aspect-video bg-muted">
                {popularNews.image ? (
                  <Image
                    src={popularNews.image}
                    alt=""
                    fill
                    className="object-cover group-hover:opacity-95"
                    sizes="(max-width: 1024px) 100vw, 25vw"
                  />
                ) : null}
              </div>
              <p className="mt-2 text-sm font-bold leading-snug group-hover:underline">
                {popularNews.title}
              </p>
            </Link>
          </div>
        </aside>
        <section className="lg:col-span-1">
          <h3 className="mb-4 text-center text-xl font-bold">خاص خبریں</h3>
          <div className="space-y-0 divide-y divide-border">
            {specialNews.map((s) => (
              <Link
                key={s.id}
                href={s.href}
                className="flex gap-3 py-3 text-start first:pt-0 hover:bg-muted/40"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold leading-snug">{s.title}</p>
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
              </Link>
            ))}
          </div>
        </section>
        <section className="lg:col-span-2">
          <Link href={leadColumn.href} className="block text-start">
            <h2 className="text-2xl font-bold leading-tight hover:underline sm:text-3xl">
              {leadColumn.title}
            </h2>
          </Link>
          <div className="relative mt-4 aspect-[21/11] bg-muted">
            {leadColumn.image ? (
              <Link href={leadColumn.href} className="absolute inset-0 block">
                <Image
                  src={leadColumn.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
              </Link>
            ) : null}
          </div>
          {leadColumn.excerpt ? (
            <p className="mt-2 text-sm text-muted-foreground">{leadColumn.excerpt}</p>
          ) : null}
          <ul className="mt-4 space-y-0">
            {leadSubList.map((s, i) => (
              <li key={s.id}>
                {i > 0 ? <Separator className="my-3" /> : null}
                <Link
                  href={s.href}
                  className="flex gap-3 text-start hover:bg-muted/30"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold leading-snug">{s.title}</p>
                  </div>
                  {s.image ? (
                    <div className="relative size-14 shrink-0 overflow-hidden bg-muted">
                      <Image
                        src={s.image}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                    </div>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PortalShell>
  );
}
