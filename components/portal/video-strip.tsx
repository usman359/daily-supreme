import Image from "next/image";
import Link from "next/link";
import { images, videoList } from "@/lib/portal-content";

function PlayIcon() {
  return (
    <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/40">
      <span className="flex size-10 items-center justify-center rounded-full bg-white/95 text-zinc-900 shadow">
        <svg viewBox="0 0 24 24" className="ms-0.5 size-5" aria-hidden>
          <path fill="currentColor" d="M8 5v14l11-7z" />
        </svg>
      </span>
    </span>
  );
}

export function VideoStrip() {
  return (
    <section className="border-y border-border bg-zinc-800 py-10 text-zinc-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h3 className="mb-6 text-start text-2xl font-bold">ویڈیوز</h3>
        <div className="grid gap-6 lg:grid-cols-5 lg:gap-8">
          <div className="space-y-4 lg:col-span-2">
            {videoList.map((v) => (
              <Link
                key={v.id}
                href={v.href}
                className="flex gap-3 text-start hover:opacity-95"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold leading-snug">{v.title}</p>
                </div>
                <div className="relative aspect-video w-36 shrink-0 overflow-hidden bg-zinc-900 sm:w-44">
                  {v.image ? (
                    <Image
                      src={v.image}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="176px"
                    />
                  ) : null}
                  <PlayIcon />
                </div>
              </Link>
            ))}
          </div>
          <div className="lg:col-span-3">
            <div className="relative aspect-video bg-zinc-900">
              <Image
                src={images.vidFeat}
                alt=""
                fill
                className="object-cover opacity-90"
                sizes="(max-width: 1024px) 100vw, 60vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6">
                <p className="text-balance text-xl font-bold leading-tight sm:text-3xl">
                  خصوصی پروگرام: ہفتے کی اہم خبروں کا جائزہ
                </p>
              </div>
              <PlayIcon />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
