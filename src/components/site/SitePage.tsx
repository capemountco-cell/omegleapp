import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import omegleLogoAsset from "@/assets/omegle_logo.svg.asset.json";
import { BRAND, type Step } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { SiteFooter } from "./SiteFooter";

/** Shell for the public information pages: header, breadcrumb, content, footer. */
export function SitePage({
  crumb,
  home = "Home",
  start = "Start Chatting",
  children,
}: {
  crumb: string;
  /** Overrides for translated pages. */
  home?: string;
  start?: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-black text-white antialiased">
      <div className="bg-[radial-gradient(ellipse_80%_420px_at_50%_0%,oklch(0.72_0.18_260/0.22),transparent)]">
        <header className="mx-auto flex max-w-2xl items-center justify-between px-6 pt-[max(1.25rem,env(safe-area-inset-top))]">
          <Link to="/" aria-label={`${BRAND} home`}>
            <img
              src={omegleLogoAsset.url}
              alt={BRAND}
              width={396}
              height={172}
              className="h-8 w-auto"
            />
          </Link>
          <Link
            to="/"
            className="inline-flex h-10 items-center rounded-full bg-white/8 px-4 text-sm font-medium tracking-tight text-white orbit-hairline transition-colors hover:bg-white/12"
          >
            {start}
          </Link>
        </header>
        <main className="mx-auto max-w-2xl px-6 pb-16 pt-10">
          <nav aria-label="Breadcrumb" className="mb-5 text-[13px] text-white/55">
            <ol className="flex flex-wrap gap-2">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  {home}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-white/75">
                {crumb}
              </li>
            </ol>
          </nav>
          <div className="space-y-12">{children}</div>
        </main>
      </div>
      <SiteFooter />
    </div>
  );
}

export function PageIntro({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h1 className="text-balance text-[2.25rem] font-semibold leading-[1.08] tracking-tight sm:text-[2.75rem]">
        {title}
      </h1>
      <p className="mt-5 text-[17px] leading-relaxed text-white/75">{children}</p>
    </div>
  );
}

export function StartCta({
  label = "Start Chatting",
  note = "Free · No sign-up · 18+ only",
}: {
  label?: string;
  note?: string;
}) {
  return (
    <div>
      <Link
        to="/"
        className="inline-flex h-14 w-full items-center justify-center rounded-full bg-white px-8 text-base font-medium tracking-tight text-black shadow-[0_10px_40px_-10px_rgba(255,255,255,0.4)] transition-all duration-200 hover:bg-white/95 active:scale-[0.98] sm:w-auto sm:min-w-64"
      >
        {label}
      </Link>
      <p className="mt-3 text-[13px] text-white/60">{note}</p>
    </div>
  );
}

export function Section({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("space-y-4", className)}>
      <h2 className="text-[1.375rem] font-semibold tracking-tight text-white">{title}</h2>
      {children}
    </section>
  );
}

export function Steps({ steps }: { steps: Step[] }) {
  return (
    <ol className="space-y-6">
      {steps.map((s, i) => (
        <li key={s.title} className="flex gap-4">
          <span
            aria-hidden
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[14px] font-semibold tabular-nums text-white/85"
          >
            {i + 1}
          </span>
          <div className="pt-1">
            <h3 className="text-[16px] font-semibold tracking-tight">{s.title}</h3>
            <p className="mt-1 text-[15px] leading-relaxed text-white/70">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function PillLinks({ links }: { links: { to: string; label: string }[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {links.map((l) => (
        <li key={l.to}>
          <Link
            to={l.to}
            className="inline-flex min-h-11 items-center rounded-full border border-white/10 bg-white/[0.04] px-4 text-[14px] text-white/80 transition-colors hover:border-white/25 hover:text-white"
          >
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function TipList({ tips }: { tips: string[] }) {
  return (
    <ul className="space-y-3">
      {tips.map((t) => (
        <li key={t} className="flex gap-3 text-[16px] leading-relaxed text-white/75">
          <span aria-hidden className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-white/50" />
          {t}
        </li>
      ))}
    </ul>
  );
}
