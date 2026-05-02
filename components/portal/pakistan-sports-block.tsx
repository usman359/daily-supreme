import Image from "next/image";
import Link from "next/link";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import {
  images,
  pakistanStories,
  sportsLead,
  sportsSecondary,
} from "@/lib/portal-content";
import { PortalShell } from "./portal-shell";

function ThumbRow({ story }: { story: (typeof pakistanStories)[0] }) {
  return (
    <Link
      href={story.href}
      className="flex gap-3 border-b border-border py-3 text-start last:border-b-0 hover:bg-muted/40"
    >
      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold leading-snug sm:text-base">{story.title}</p>
      </div>
      {story.image ? (
        <div className="relative size-20 shrink-0 overflow-hidden bg-muted sm:size-24">
          <Image
            src={story.image}
            alt=""
            fill
            className="object-cover"
            sizes="96px"
          />
        </div>
      ) : null}
    </Link>
  );
}

export function PakistanSportsBlock() {
  return (
    <PortalShell className="border-b border-border py-8">
      <div className="grid gap-8 lg:grid-cols-12">
        <section className="lg:col-span-4">
          <h3 className="mb-3 text-2xl font-bold">پاکستان</h3>
          <div className="rounded-none border border-border bg-card">
            {pakistanStories.map((s) => (
              <ThumbRow key={s.id} story={s} />
            ))}
          </div>
        </section>
        <section className="lg:col-span-8">
          <h3 className="mb-3 text-2xl font-bold">کھیل</h3>
          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <AspectRatio ratio={16 / 10}>
                <div className="relative size-full bg-muted">
                  <Link href={sportsLead.href} className="absolute inset-0 block">
                    {sportsLead.image ? (
                      <Image
                        src={sportsLead.image}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    ) : null}
                  </Link>
                </div>
              </AspectRatio>
              <Link href={sportsLead.href} className="mt-3 block text-start">
                <h4 className="text-xl font-bold leading-snug hover:underline sm:text-2xl">
                  {sportsLead.title}
                </h4>
              </Link>
              {sportsLead.time ? (
                <p className="mt-1 text-xs text-muted-foreground">{sportsLead.time}</p>
              ) : null}
              {sportsLead.excerpt ? (
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {sportsLead.excerpt}
                </p>
              ) : null}
            </div>
            <div className="grid grid-cols-2 gap-3">
              {sportsSecondary.map((s) => (
                <Link key={s.id} href={s.href} className="group text-start">
                  <div className="relative aspect-video overflow-hidden bg-muted">
                    {s.image ? (
                      <Image
                        src={s.image}
                        alt=""
                        fill
                        className="object-cover transition group-hover:opacity-95"
                        sizes="(max-width: 1024px) 50vw, 25vw"
                      />
                    ) : null}
                  </div>
                  <p className="mt-2 text-sm font-bold leading-snug group-hover:underline">
                    {s.title}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div>
          <h3 className="mb-3 text-2xl font-bold">انٹرٹینمنٹ</h3>
          <div className="relative aspect-video bg-muted">
            <Image
              src={images.ent}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
        <div>
          <h3 className="mb-3 text-2xl font-bold">انٹرنیشنل</h3>
          <div className="relative aspect-video bg-muted">
            <Image
              src={images.intl}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
