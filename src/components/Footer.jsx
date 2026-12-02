import { SITE_CONFIG } from "../config/site";

export default function Footer() {
  return (
    <footer className="border-t border-border-default bg-bg-surface py-10">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-3">
          <img src="./favicon.png" alt="Transverz" className="h-7 w-7 rounded-full" />
          <div>
            <div className="text-sm font-semibold text-text-primary">
              {SITE_CONFIG.brandName}
            </div>
            <div className="text-xs text-text-secondary">
              Sovereign Meeting Intelligence & Institutional Second Brain
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-text-secondary">
          <a href="#product" className="hover:text-text-brand">
            Product
          </a>
          <a href="#second-brain" className="hover:text-text-brand">
            Second Brain
          </a>
          <a href="#privacy" className="hover:text-text-brand">
            Privacy
          </a>
          <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="hover:text-text-brand">
            {SITE_CONFIG.contactEmail}
          </a>
          <span>© {new Date().getFullYear()} {SITE_CONFIG.teamName}</span>
        </div>
      </div>
    </footer>
  );
}
