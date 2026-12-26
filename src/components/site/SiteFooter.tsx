import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { PT_PAGE } from "@/data/portuguese";
import { ANSWER_PAGE_LIST } from "@/data/siteContent";
import { USE_CASES, landingPath } from "@/data/useCases";
import { BRAND, BRAND_NOTE, SITE_DESCRIPTION } from "@/lib/seo";

const linkClass =
  "inline-block py-1.5 text-[14px] text-white/60 transition-colors hover:text-white";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.08] bg-black px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-10 text-white">
      <div className="mx-auto max-w-4xl">
        <nav aria-label="Footer" className="grid gap-8 sm:grid-cols-3">
          <Column heading={BRAND}>
            <FooterLink to="/">Start chatting</FooterLink>
            <FooterLink to="/how-it-works">How it works</FooterLink>
            <FooterLink to="/why-omegle-health">Why {BRAND}</FooterLink>
            <FooterLink to="/mic-check">Mic test</FooterLink>
            <FooterLink to={PT_PAGE.path}>{PT_PAGE.label}</FooterLink>
          </Column>
          <Column heading="Questions">
            {ANSWER_PAGE_LIST.map((p) => (
              <FooterLink key={p.path} to={p.path}>
                {p.label}
              </FooterLink>
            ))}
          </Column>
          <Column heading="Ways to chat">
            {USE_CASES.map((u) => (
              <FooterLink key={u.slug} to={landingPath(u.slug)}>
                {u.label}
              </FooterLink>
            ))}
          </Column>
        </nav>
        <div className="mt-8 space-y-1.5 border-t border-white/[0.06] pt-6 text-[13px] leading-relaxed text-white/55">
          <p>{SITE_DESCRIPTION}</p>
          <p>{BRAND_NOTE}</p>
        </div>
      </div>
    </footer>
  );
}

function Column({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-[13px] font-semibold text-white/85">{heading}</h2>
      <ul className="mt-2">{children}</ul>
    </div>
  );
}

function FooterLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <li>
      <Link to={to} className={linkClass}>
        {children}
      </Link>
    </li>
  );
}
