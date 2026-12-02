import { Check, X } from "lucide-react";

import { COMPARISON_ROWS } from "../data/productData";

export default function ComparisonSection() {
  return (
    <section className="border-t border-border-default bg-bg-surface py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-brand">
            The Market Gap
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            Why commercial AI meeting tools get blocked inside real businesses.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary">
            Consumer notetakers were built for convenience—not client confidentiality,
            security audits, or compounding organizational memory.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border border-border-default bg-bg-page shadow-sm">
          <div className="grid grid-cols-1 border-b border-border-default bg-bg-surface px-6 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary md:grid-cols-[0.9fr_1.05fr_1.05fr] md:gap-6">
            <div>Capability</div>
            <div className="hidden md:block">Commercial Cloud Notetakers</div>
            <div className="hidden text-text-brand md:block">Transverz</div>
          </div>

          <div className="divide-y divide-border-default">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.dimension}
                className="grid grid-cols-1 gap-4 px-6 py-5 md:grid-cols-[0.9fr_1.05fr_1.05fr] md:items-start md:gap-6"
              >
                <div className="text-sm font-semibold text-text-primary">
                  {row.dimension}
                </div>

                <div className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-bg-danger-disabled text-bg-danger">
                    <X className="h-3.5 w-3.5" />
                  </span>
                  <span>{row.commercial}</span>
                </div>

                <div className="flex items-start gap-2.5 rounded-xl bg-bg-brand-surface/70 p-3 text-sm leading-relaxed text-text-primary md:bg-transparent md:p-0">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-bg-success-disabled text-bg-success">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-medium">{row.transverz}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
