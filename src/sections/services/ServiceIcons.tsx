import type { ServiceItem } from "@/lib/types";

type Props = { icon: ServiceItem["icon"]; className?: string };

export function ServiceIcon({ icon, className }: Props) {
  const common = "h-6 w-6 text-primary";
  const merged = [common, className].filter(Boolean).join(" ");

  switch (icon) {
    case "install":
      return (
        <svg className={merged} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <path d="M12 3v6" />
          <path d="M8 9h8" />
          <path d="M6 21h12" />
          <path d="M7 9v12" />
          <path d="M17 9v12" />
          <path d="M9 15h6" />
        </svg>
      );
    case "maintain":
      return (
        <svg className={merged} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <path d="M14.7 6.3a4 4 0 0 0-5.4 0L4 11.6V20h4v-4h8v4h4v-8.4z" />
        </svg>
      );
    case "repair":
      return (
        <svg className={merged} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <path d="M14.7 6.3a4 4 0 0 0-6.4 4.4l-.7.7" />
          <path d="M9.3 17.7a4 4 0 0 0 6.4-4.4l.7-.7" />
          <path d="M20 3 9 14" />
          <path d="M14 3h6v6" />
        </svg>
      );
    case "amc":
      return (
        <svg className={merged} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <rect x="4" y="5" width="16" height="14" rx="2" />
          <path d="M8 3v4" />
          <path d="M16 3v4" />
          <path d="M4 11h16" />
        </svg>
      );
    default:
      return null;
  }
}
