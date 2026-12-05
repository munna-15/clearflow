import Link from "next/link";
import { Phone } from "lucide-react";
import { site } from "@/config/site";

export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-navy/10 bg-white lg:hidden">
      <a
        href={site.phone.href}
        className="flex items-center justify-center gap-2 py-3.5 font-bold text-navy"
      >
        <Phone aria-hidden className="h-4 w-4" />
        Call now
      </a>
      <Link
        href={site.quoteHref}
        className="flex items-center justify-center bg-orange py-3.5 font-bold text-navy"
      >
        Free quote
      </Link>
    </div>
  );
}
