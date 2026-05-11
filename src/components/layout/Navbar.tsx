"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { startTransition, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils/cn";
import { publicImageUrl } from "@/lib/assets/public-image-url";
import { siteConfig } from "@/lib/data/company";
import { useAdminSession } from "@/lib/auth/AdminSessionContext";
import { Container } from "@/components/ui/Container";
import { siteNavLinks } from "@/lib/constants/navigation";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { isAdmin } = useAdminSession();

  return (
    <header className="sticky top-0 z-50 overflow-visible border-b border-border/80 bg-white/95 py-1.5 shadow-[0_1px_0_rgba(0,0,0,0.04)] sm:py-2 md:py-3.5">
      {/* Vertical padding outside the inner row so the circle can extend without clipping. */}
      <Container className="flex min-h-12 items-center justify-between gap-2 sm:min-h-14 sm:gap-3 md:h-14 md:gap-4 md:py-0">
        <Link
          prefetch
          href="/"
          className="relative z-[1] -ml-3 flex min-w-0 flex-1 items-center justify-start gap-2.5 overflow-visible rounded-md text-foreground outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary sm:-ml-4 sm:gap-3 md:-ml-6 md:max-w-[min(100%,44rem)] md:gap-3.5 lg:-ml-8"
        >
          <span
            className={cn(
              "relative z-[2] flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1 shadow-md ring-1 ring-border/80 sm:p-1",
              /* Slightly larger ring than the bar row so logo reads bolder in the header */
              "h-[4.25rem] w-[4.25rem] sm:h-[4.75rem] sm:w-[4.75rem] md:h-[5.75rem] md:w-[5.75rem] md:p-1.5",
            )}
          >
            <Image
              src={publicImageUrl(siteConfig.logoSrc)}
              alt=""
              width={480}
              height={132}
              priority
              className="h-full w-full origin-center scale-[1.11] object-contain md:scale-[1.12]"
            />
          </span>
          <span
            className={cn(
              "min-w-0 break-words bg-clip-text text-left text-base font-semibold leading-snug tracking-tight text-transparent sm:text-lg md:text-xl",
              /* Red start → longer blue finish (reads toward “Ice” / cool end of the name) */
              "bg-[linear-gradient(100deg,#450a0a_0%,#7f1d1d_12%,#b91c1c_26%,#dc2626_40%,#f87171_50%,#be123c_58%,#9f1239_66%,#4338ca_76%,#2563eb_84%,#1d4ed8_92%,#172554_100%)]",
            )}
          >
            {siteConfig.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {siteNavLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                prefetch
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3 py-2 text-sm font-medium transition-colors",
                  active ? "bg-muted text-foreground" : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            );
          })}
          {isAdmin ? (
            <Link
              prefetch
              href="/billing"
              className={cn(
                "rounded-full px-3 py-2 text-sm font-medium transition-colors",
                pathname === "/billing"
                  ? "bg-primary text-primary-foreground"
                  : "text-primary hover:bg-primary/5",
              )}
            >
              Billing
            </Link>
          ) : null}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {isAdmin ? (
            <LogoutButton />
          ) : (
            <Link
              prefetch
              href="/admin/login"
              className="rounded-full border border-transparent px-3 py-2 text-xs font-semibold uppercase tracking-wide text-primary transition-colors hover:border-border hover:bg-muted/60"
            >
              Login as Admin
            </Link>
          )}
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Toggle menu</span>
          <span className="relative block h-3.5 w-4">
            <motion.span
              className="absolute left-0 top-0 h-0.5 w-4 rounded-full bg-foreground"
              animate={{ rotate: open ? 45 : 0, y: open ? 6 : 0 }}
            />
            <motion.span
              className="absolute left-0 top-[6px] h-0.5 w-4 rounded-full bg-foreground"
              animate={{ opacity: open ? 0 : 1 }}
            />
            <motion.span
              className="absolute left-0 top-3 h-0.5 w-4 rounded-full bg-foreground"
              animate={{ rotate: open ? -45 : 0, y: open ? -6 : 0 }}
            />
          </span>
        </button>
      </Container>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-border bg-white md:hidden"
          >
            <Container className="flex flex-col gap-1 py-4">
              {siteNavLinks.map((item) => (
                <Link
                  prefetch
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 text-sm font-medium text-foreground hover:bg-muted"
                >
                  {item.label}
                </Link>
              ))}
              {isAdmin ? (
                <Link
                  prefetch
                  href="/billing"
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 text-sm font-medium text-primary hover:bg-muted"
                >
                  Billing
                </Link>
              ) : null}
              <div className="mt-2 border-t border-border pt-3">
                {isAdmin ? (
                  <LogoutButton onDone={() => setOpen(false)} className="w-full justify-center" />
                ) : (
                  <Link
                    prefetch
                    href="/admin/login"
                    onClick={() => setOpen(false)}
                    className="flex w-full items-center justify-center rounded-xl border border-border px-3 py-3 text-xs font-semibold uppercase tracking-wide text-primary"
                  >
                    Login as Admin
                  </Link>
                )}
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function LogoutButton({ onDone, className }: { onDone?: () => void; className?: string }) {
  const { logout } = useAdminSession();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <button
      type="button"
      className={cn(
        "rounded-full border border-border px-3 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground transition-colors hover:border-foreground/20 hover:text-foreground",
        className,
      )}
      onClick={() => {
        logout();
        if (pathname.startsWith("/billing")) {
          startTransition(() => {
            router.push("/");
          });
        }
        onDone?.();
      }}
    >
      Logout
    </button>
  );
}
