import Image from "next/image";
import Link from "next/link";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { factCheckFeature, lifestyleFeature } from "@/lib/portal-content";
import { PortalShell } from "./portal-shell";

function Feature({ story, label }: { story: typeof lifestyleFeature; label: string }) {
  return (
    <section className="text-start">
      <h3 className="mb-3 text-2xl font-bold">{label}</h3>
      <AspectRatio ratio={16 / 10}>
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

export function SectionTwoFeatures() {
  return (
    <PortalShell className="border-b border-border py-8">
      <div className="grid gap-8 md:grid-cols-2">
        <Feature story={lifestyleFeature} label="لائف اسٹائل" />
        <Feature story={factCheckFeature} label="فیکٹ چیک" />
      </div>
    </PortalShell>
  );
}
