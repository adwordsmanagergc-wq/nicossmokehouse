import Link from "next/link";
import { MapPin } from "lucide-react";
import { SUBURB_LIST } from "@/lib/catering/suburbs";

/**
 * Areas we cater, shown as plain text with one link to the catering hub.
 * Area details live in one place (/catering-bali#areas) instead of
 * separate near-duplicate area pages.
 */
export default function SuburbSelector({ cuisineName }: { cuisineName?: string }) {
  const names = SUBURB_LIST.map((s) => s.name);
  const list = `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
  return (
    <div className="mx-auto w-full max-w-xl text-center">
      <p className="text-cream/80">
        {cuisineName ? `${cuisineName} catering` : "Catering"} delivered to {list}, and further afield on request.
      </p>
      <Link
        href="/catering-bali#areas"
        className="mt-5 inline-flex items-center gap-2 rounded-full border border-amber-700/40 bg-black/50 px-5 py-3 text-sm font-semibold text-cream transition hover:border-fire hover:text-fire"
      >
        <MapPin className="h-4 w-4 text-fire" aria-hidden="true" />
        What to expect in your area
      </Link>
    </div>
  );
}
