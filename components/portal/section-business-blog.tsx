import Image from "next/image";
import Link from "next/link";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Card } from "@/components/ui/card";
import { geistSans } from "@/lib/fonts";
import { blogLead, businessBlogRow, businessLead } from "@/lib/portal-content";
import { PortalShell } from "./portal-shell";

function LargeStory({
  label,
  story,
}: {
  label: string;
  story: typeof businessLead;
}) {
  return (
    <section className="text-start">
      <h3 className="mb-3 inline-block border-b-2 border-foreground pb-1 text-2xl font-bold">
        {label}
      </h3>
      <AspectRatio ratio={16 / 9}>
        <div className="relative size-full bg-muted">
          <Link href={story.href} className="absolute inset-0 block">
            {story.image ? (
              <Image
                src={story.image}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            ) : null}
          </Link>
        </div>
      </AspectRatio>
      <Link href={story.href} className="mt-3 block">
        <h4 className="text-lg font-bold leading-snug hover:underline sm:text-xl">
          {story.title}
        </h4>
      </Link>
      {story.excerpt ? (
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {story.excerpt}
        </p>
      ) : null}
    </section>
  );
}

export function SectionBusinessBlog() {
  return (
    <PortalShell className="border-b border-border py-8">
      <div className="grid gap-8 md:grid-cols-2">
        <LargeStory label="بزنس" story={businessLead} />
        <LargeStory label="بلاگ" story={blogLead} />
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {businessBlogRow.map((s) => (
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
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                ) : null}
              </Link>
            </div>
            <div className="p-3">
              <Link
                href={s.href}
                className="text-sm font-bold leading-snug hover:underline"
              >
                {s.title}
              </Link>
            </div>
          </Card>
        ))}
      </div>
      <div
        className={`${geistSans.className} mt-10 flex flex-wrap justify-center gap-3 text-xs text-muted-foreground`}
      >
        <span className="rounded border border-border px-3 py-2 hover:bg-muted">
          App Store (ڈیمو)
        </span>
        <span className="rounded border border-border px-3 py-2 hover:bg-muted">
          Google Play (ڈیمو)
        </span>
      </div>
    </PortalShell>
  );
}
