"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { publicImageUrl } from "@/lib/assets/public-image-url";
import { cn } from "@/lib/utils/cn";

function fallbackLetters(roleShort: string): string {
  const t = roleShort.trim();
  if (t.length <= 4) return t.toUpperCase();
  return t.slice(0, 3).toUpperCase();
}

type LeadershipAvatarProps = {
  src: string;
  /** Accessibility label (e.g. person name or role). */
  alt: string;
  /** Short role for placeholder initials when the image fails to load. */
  roleShort: string;
  sizeClass?: string;
};

export function LeadershipAvatar({ src, alt, roleShort, sizeClass = "h-36 w-36 sm:h-40 sm:w-40" }: LeadershipAvatarProps) {
  const [failed, setFailed] = useState(false);
  const onError = useCallback(() => setFailed(true), []);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "flex shrink-0 items-center justify-center rounded-full bg-muted ring-2 ring-primary/15 text-center text-sm font-bold leading-tight tracking-tight text-muted-foreground",
          sizeClass,
        )}
      >
        {fallbackLetters(roleShort)}
      </div>
    );
  }

  return (
    <div className={cn("relative shrink-0 overflow-hidden rounded-full shadow-md ring-2 ring-primary/20", sizeClass)}>
      <Image
        src={publicImageUrl(src)}
        alt={alt}
        fill
        className="object-cover object-center"
        sizes="140px"
        onError={onError}
      />
    </div>
  );
}
