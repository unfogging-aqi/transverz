import { ArrowRight, Check, Copy, Mail } from "lucide-react";
import { useState } from "react";

import { SITE_CONFIG } from "../config/site";

const DEPLOY_CHOICES = [
  "100% Air-Gapped / On-Device",
  "Private VPC / Kubernetes",
  "Connected Hybrid Model Mesh",
  "Not sure yet — advise us",
];

export default function DemoSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    teamSize: "10-50 seats",
    deployment: DEPLOY_CHOICES[1],
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submittedMode, setSubmittedMode] = useState(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const buildSummaryText = () =>
    [
      `Name: ${form.name}`,
      `Work Email: ${form.email}`,
      `Company: ${form.company}`,
      `Team Size: ${form.teamSize}`,
      `Deployment Model: ${form.deployment}`,
      `Goals / Context: ${form.notes || "N/A"}`,
    ].join("\n");

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Transverz Demo Request — ${form.company || form.name || "Enterprise Inquiry"}`,
    );
    const body = encodeURIComponent(buildSummaryText());
    return `mailto:${SITE_CONFIG.contactEmail}?subject=${subject}&body=${body}`;
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!form.name.trim() || !form.email.trim() || !form.company.trim()) {
      setError("Please fill in your name, work email, and company.");
      return;
    }

    if (SITE_CONFIG.demoFormEndpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(SITE_CONFIG.demoFormEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(form),
        });
        if (!res.ok) {
          throw new Error("Could not submit form automatically.");
        }
        setSubmittedMode("endpoint");
      } catch {
        window.location.href = buildMailtoHref();
        setSubmittedMode("mailto");
      } finally {
        setSubmitting(false);
      }
      return;
    }

    window.location.href = buildMailtoHref();
    setSubmittedMode("mailto");
  };

  return (
    <section id="demo" className="border-t border-border-default bg-bg-page py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-brand">
              Book a Demo or Partner With Us
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
              See Transverz running live on your security model.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-text-secondary">
              Whether you are evaluating an air-gapped pilot for a deal team, deploying
              into a private Kubernetes cluster, or exploring partnership and investment
              opportunities—we would love to show you the product live.
            </p>

            <div className="mt-8 space-y-4 rounded-3xl border border-border-default bg-bg-surface p-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
                Direct Contact
              </div>
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="inline-flex items-center gap-2.5 text-base font-semibold text-text-brand hover:underline"
              >
                <Mail className="h-4 w-4" />
                {SITE_CONFIG.contactEmail}
              </a>
              <p className="text-xs leading-relaxed text-text-secondary">
                In a 25-minute walkthrough we cover silent capture, speaker resolution,
                Ask Recording audio Q&A, the Second-Brain Knowledge Graph, and your
                preferred custody boundary.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-border-default bg-bg-surface p-6 shadow-md sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="demo-name"
                    className="block text-xs font-semibold text-text-primary"
                  >
                    Full name *
                  </label>
                  <input
                    id="demo-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Alex Rivera"
                    className="mt-1.5 w-full rounded-xl border border-border-emphasis bg-bg-page px-3.5 py-2.5 text-sm text-text-primary outline-none transition-colors focus:border-border-brand"
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-email"
                    className="block text-xs font-semibold text-text-primary"
                  >
                    Work email *
                  </label>
                  <input
                    id="demo-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="mt-1.5 w-full rounded-xl border border-border-emphasis bg-bg-page px-3.5 py-2.5 text-sm text-text-primary outline-none transition-colors focus:border-border-brand"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="demo-company"
                    className="block text-xs font-semibold text-text-primary"
                  >
                    Company / Firm *
                  </label>
                  <input
                    id="demo-company"
                    type="text"
                    required
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Meridian Partners"
                    className="mt-1.5 w-full rounded-xl border border-border-emphasis bg-bg-page px-3.5 py-2.5 text-sm text-text-primary outline-none transition-colors focus:border-border-brand"
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-size"
                    className="block text-xs font-semibold text-text-primary"
                  >
                    Team size
                  </label>
                  <select
                    id="demo-size"
                    value={form.teamSize}
                    onChange={(e) => setForm({ ...form, teamSize: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-border-emphasis bg-bg-page px-3.5 py-2.5 text-sm text-text-primary outline-none transition-colors focus:border-border-brand"
                  >
                    <option value="1-10 seats">1–10 seats (Executive / Deal Team)</option>
                    <option value="10-50 seats">10–50 seats</option>
                    <option value="50-250 seats">50–250 seats</option>
                    <option value="250+ enterprise">250+ enterprise</option>
                    <option value="Investor / Partner">Investor / Strategic Partner</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="demo-deploy"
                  className="block text-xs font-semibold text-text-primary"
                >
                  Preferred custody & deployment model
                </label>
                <select
                  id="demo-deploy"
                  value={form.deployment}
                  onChange={(e) => setForm({ ...form, deployment: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-border-emphasis bg-bg-page px-3.5 py-2.5 text-sm text-text-primary outline-none transition-colors focus:border-border-brand"
                >
                  {DEPLOY_CHOICES.map((choice) => (
                    <option key={choice} value={choice}>
                      {choice}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="demo-notes"
                  className="block text-xs font-semibold text-text-primary"
                >
                  What meetings or workflows are most critical for your team?
                </label>
                <textarea
                  id="demo-notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="E.g. client diligence calls without meeting bots, HIPAA/VPC custody, cross-meeting knowledge search..."
                  className="mt-1.5 w-full resize-none rounded-xl border border-border-emphasis bg-bg-page px-3.5 py-2.5 text-sm text-text-primary outline-none transition-colors focus:border-border-brand"
                />
              </div>

              {error && (
                <p className="rounded-xl bg-bg-danger-disabled px-3.5 py-2 text-xs font-medium text-bg-danger">
                  {error}
                </p>
              )}

              {submittedMode && (
                <div className="rounded-xl border border-border-brand/40 bg-bg-brand-surface p-3.5 text-xs text-text-primary">
                  <strong className="font-semibold text-text-brand">
                    Demo brief ready:
                  </strong>{" "}
                  {submittedMode === "endpoint"
                    ? "Thank you — your request has been submitted."
                    : `Your email client was opened to ${SITE_CONFIG.contactEmail}. You can also copy the brief below if you use webmail.`}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-bg-primary px-5 py-3 text-sm font-semibold text-text-inverse shadow-sm transition-colors hover:bg-bg-primary-hover disabled:opacity-60"
                >
                  {submitting ? "Sending..." : "Request Live Demo"}
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border-emphasis bg-bg-page px-4 py-3 text-xs font-semibold text-text-primary transition-colors hover:border-border-brand hover:text-text-brand"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-bg-success" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Brief
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
