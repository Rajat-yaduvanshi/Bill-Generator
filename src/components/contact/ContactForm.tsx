"use client";

import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/data/company";

export function ContactForm() {
  const subject = encodeURIComponent(`Inquiry — ${siteConfig.name}`);
  const mailto = `mailto:${siteConfig.email}?subject=${subject}`;

  return (
    <form
      className="rounded-3xl border border-border bg-white p-8 shadow-sm"
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-foreground">
          Name
          <input
            className="mt-2 w-full rounded-xl border border-border bg-muted/40 px-3 py-2 text-sm outline-none ring-ring/40 focus:ring-2"
            placeholder="Your name"
            readOnly
          />
        </label>
        <label className="text-sm font-medium text-foreground">
          Company
          <input
            className="mt-2 w-full rounded-xl border border-border bg-muted/40 px-3 py-2 text-sm outline-none ring-ring/40 focus:ring-2"
            placeholder="Company / plant"
            readOnly
          />
        </label>
      </div>
      <label className="mt-4 block text-sm font-medium text-foreground">
        Message
        <textarea
          className="mt-2 min-h-[140px] w-full rounded-xl border border-border bg-muted/40 px-3 py-2 text-sm outline-none ring-ring/40 focus:ring-2"
          placeholder="Expected bulk volume, collection or processing schedule, dispatch routes, site location…"
          readOnly
        />
      </label>
      <p className="mt-3 text-xs text-muted-foreground">
        Form submission is disabled on the static build — email{" "}
        <a className="font-semibold text-primary hover:underline" href={mailto}>
          {siteConfig.email}
        </a>{" "}
        to reach the team.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button type="button" variant="secondary" disabled>
          Submit (coming soon)
        </Button>
        <a
          href={mailto}
          className="inline-flex items-center justify-center rounded-full border border-border bg-white px-5 py-2.5 text-sm font-medium shadow-sm transition-shadow hover:shadow-md"
        >
          Open email
        </a>
      </div>
    </form>
  );
}
