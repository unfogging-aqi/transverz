import { Quote } from "lucide-react";

import { SITE_CONFIG } from "../config/site";

export default function FounderSection() {
  return (
    <section className="border-t border-border-default bg-bg-surface py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="rounded-3xl border border-border-brand/30 bg-bg-brand-surface p-8 sm:p-12">
          <Quote className="h-8 w-8 text-text-brand" />
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
            Why we built Transverz
          </h2>

          <div className="mt-5 space-y-4 text-base leading-relaxed text-text-secondary">
            <p>
              Every high-trust organization runs on spoken commitments—deal terms,
              clinical judgements, board debates, architectural trade-offs—yet teams are
              forced into an impossible choice: either invite a third-party cloud bot
              onto sensitive calls, or let institutional knowledge evaporate the moment
              everyone hangs up.
            </p>
            <p>
              We built Transverz because privacy and intelligence should never be a
              trade-off. Your meetings should capture silently from your own device,
              stay inside boundaries you control, and compound into a Second Brain that
              proves every answer straight from the spoken audio—never guessing, never
              inventing citations.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-border-brand/20 pt-5">
            <div>
              <div className="text-sm font-semibold text-text-primary">
                {SITE_CONFIG.teamName}
              </div>
              <div className="text-xs text-text-secondary">
                Sovereign Meeting Intelligence · {SITE_CONFIG.domain.replace("https://", "")}
              </div>
            </div>

            <a
              href="#demo"
              className="rounded-xl bg-bg-primary px-4 py-2 text-xs font-semibold text-text-inverse transition-colors hover:bg-bg-primary-hover"
            >
              Talk With Our Team
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
