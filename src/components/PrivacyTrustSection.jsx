import { Lock, ShieldAlert, ShieldCheck } from "lucide-react";

import { PRIVACY_PILLARS } from "../data/productData";

export default function PrivacyTrustSection() {
  return (
    <section id="privacy" className="border-t border-border-default bg-bg-surface py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-brand">
              Privacy & Security Architecture
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
              Engineered to pass your CISO and General Counsel on day one.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-text-secondary">
              Privacy isn&apos;t a policy checkbox—it is enforced in how tokens are
              stored, how networks are isolated, and how answers refuse to fabricate
              evidence.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-2xl border border-border-brand/30 bg-bg-brand-surface px-4 py-2.5 text-xs font-semibold text-text-brand">
            <Lock className="h-4 w-4" />
            Zero Third-Party Model Training on Your Data
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PRIVACY_PILLARS.map((pillar, idx) => {
            const Icon = idx % 2 === 0 ? ShieldCheck : ShieldAlert;
            return (
              <div
                key={pillar.title}
                className="rounded-3xl border border-border-default bg-bg-page p-6 transition-colors hover:border-border-brand"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-bg-brand-surface text-text-brand">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-text-primary">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {pillar.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
