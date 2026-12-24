import { ChevronDown } from "lucide-react";
import type { Faq } from "@/lib/seo";

/**
 * Collapsed FAQ. Native <details> keeps every answer in the server-rendered
 * HTML (so it matches the FAQPage data) and needs no client JavaScript.
 */
export function FaqList({ faqs, heading = "Common questions" }: { faqs: Faq[]; heading?: string }) {
  return (
    <section>
      <h2 className="text-[1.375rem] font-semibold tracking-tight text-white">{heading}</h2>
      <div className="mt-4 divide-y divide-white/[0.08] border-y border-white/[0.08]">
        {faqs.map((f) => (
          <details key={f.q} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[15px] font-medium text-white/90 [&::-webkit-details-marker]:hidden">
              <h3>{f.q}</h3>
              <ChevronDown
                className="h-4 w-4 shrink-0 text-white/45 transition-transform duration-200 group-open:rotate-180"
                strokeWidth={2}
                aria-hidden
              />
            </summary>
            <p className="pb-5 pr-8 text-[15px] leading-relaxed text-white/70">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
