import { AudioLines, BrainCircuit, CheckCircle2, Mic, Sparkles } from "lucide-react";
import { useState } from "react";

import { CAPABILITY_PILLARS } from "../data/productData";

const PILLAR_ICONS = {
  capture: Mic,
  intelligence: AudioLines,
  outcomes: Sparkles,
  "second-brain": BrainCircuit,
};

export default function CapabilitiesSection() {
  const [activeId, setActiveId] = useState(CAPABILITY_PILLARS[0].id);
  const current =
    CAPABILITY_PILLARS.find((pillar) => pillar.id === activeId) || CAPABILITY_PILLARS[0];

  return (
    <section id="product" className="border-t border-border-default bg-bg-page py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-brand">
            Complete Workflow
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            Everything your team can do from the moment a call begins.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary">
            Built end-to-end so executives, operators, and compliance teams never have
            to stitch together five separate tools.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.38fr_0.62fr]">
          {/* Pillar Selector */}
          <div className="flex flex-col gap-2.5" role="tablist" aria-label="Capability pillars">
            {CAPABILITY_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.id] || Sparkles;
              const active = pillar.id === activeId;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveId(pillar.id)}
                  className={`flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                    active
                      ? "border-border-brand bg-bg-surface shadow-sm"
                      : "border-border-default bg-bg-surface/60 hover:border-border-emphasis hover:bg-bg-surface"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      active
                        ? "bg-bg-primary text-text-inverse"
                        : "bg-bg-brand-surface text-text-brand"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-text-brand">
                      {pillar.eyebrow}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-text-primary">
                      {pillar.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Pillar Details */}
          <div className="rounded-3xl border border-border-default bg-bg-surface p-6 shadow-sm sm:p-8">
            <div className="text-xs font-semibold uppercase tracking-wider text-text-brand">
              {current.eyebrow}
            </div>
            <h3 className="mt-2 text-2xl font-bold text-text-primary">{current.title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
              {current.summary}
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {current.features.map((feat) => (
                <div
                  key={feat.title}
                  className="rounded-2xl border border-border-subtle bg-bg-page p-4"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-text-brand" />
                    <div>
                      <h4 className="text-sm font-semibold text-text-primary">
                        {feat.title}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-text-secondary">
                        {feat.detail}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
