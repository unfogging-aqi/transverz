import { ArrowUpRight, Briefcase, Building2, HeartPulse, Landmark, Shield } from "lucide-react";
import { useState } from "react";

import { VERTICALS } from "../data/productData";

const VERTICAL_ICONS = {
  legal: Briefcase,
  healthcare: HeartPulse,
  finance: Landmark,
  defense: Shield,
  product: Building2,
};

export default function VerticalsSection() {
  const [selectedId, setSelectedId] = useState(VERTICALS[0].id);
  const current = VERTICALS.find((v) => v.id === selectedId) || VERTICALS[0];

  return (
    <section id="use-cases" className="border-t border-border-default bg-bg-page py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-brand">
            Where Commercial AI Cannot Work
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            Built for high-stakes conversations that never belonged in someone else&apos;s cloud.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary">
            Whenever client NDAs, patient privacy, deal secrecy, or air-gapped networks
            ban consumer meeting bots, Transverz becomes the system of record.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2.5" role="tablist" aria-label="Industry verticals">
          {VERTICALS.map((vertical) => {
            const Icon = VERTICAL_ICONS[vertical.id] || Building2;
            const active = vertical.id === selectedId;
            return (
              <button
                key={vertical.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(vertical.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all ${
                  active
                    ? "bg-bg-primary text-text-inverse shadow-sm"
                    : "border border-border-default bg-bg-surface text-text-secondary hover:border-border-brand hover:text-text-primary"
                }`}
              >
                <Icon className="h-4 w-4" />
                {vertical.name}
              </button>
            );
          })}
        </div>

        <div className="mt-6 rounded-3xl border border-border-default bg-bg-surface p-6 shadow-sm sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-text-brand">
                {current.name}
              </span>
              <h3 className="mt-2 text-2xl font-bold text-text-primary">
                {current.headline}
              </h3>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-border-default bg-bg-page p-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-bg-danger">
                    Why Commercial AI Fails
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {current.blockedWhy}
                  </p>
                </div>

                <div className="rounded-2xl border border-border-brand/40 bg-bg-brand-surface/70 p-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-text-brand">
                    How Transverz Wins
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-text-primary">
                    {current.howTransverzWins}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-border-default bg-bg-page p-6">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
                  Example Second-Brain Query
                </div>
                <p className="mt-3 text-base font-semibold leading-relaxed text-text-primary">
                  &ldquo;{current.sampleQuery}&rdquo;
                </p>
              </div>

              <a
                href="#demo"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-text-brand hover:underline"
              >
                Request a {current.name} pilot walkthrough
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
