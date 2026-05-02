import Image from "next/image";
import { images } from "@/lib/portal-content";
import { PortalShell } from "./portal-shell";

export function AdStrip() {
  return (
    <PortalShell className="border-b border-border py-4">
      <div className="relative aspect-[21/5] w-full overflow-hidden bg-muted">
        <Image
          src={images.ad}
          alt=""
          fill
          className="object-cover"
          sizes="(max-width: 1280px) 100vw, 1280px"
        />
      </div>
    </PortalShell>
  );
}
