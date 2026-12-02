import {
  ArrowRight,
  AudioLines,
  CheckCircle2,
  GitBranch,
  Mic,
  Play,
  ShieldCheck,
  Sparkles,
  Volume2,
} from "lucide-react";
import { useState } from "react";

import { HERO_TABS } from "../data/productData";

const WAVE_BARS = [
  32, 54, 42, 70, 58, 86, 62, 92, 74, 84, 60, 78, 90, 68, 52, 76, 88, 64, 48,
  72, 56, 40,
];

export default function HeroProductStage() {
  const [activeTab, setActiveTab] = useState("capture");
  const [highlightedTurn, setHighlightedTurn] = useState("S1");
  const [playheadScoped, setPlayheadScoped] = useState(true);

  return (
    <section className="relative overflow-hidden bg-subtle-grid pb-20 pt-14 sm:pt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Founder Pitch Headline */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border-brand/30 bg-bg-brand-surface px-3.5 py-1.5 text-xs font-semibold text-text-brand">
            <ShieldCheck className="h-3.5 w-3.5" />
            Zero Bots · Air-Gap Ready · Institutional Second Brain
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
            Every conversation, remembered.{" "}
            <span className="text-text-brand">Nothing leaves your control.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            Transverz captures meetings silently without bots, extracts verifiable
            decisions and action items, and builds a private Second Brain across
            every conversation—on your laptop, your private VPC, or an air-gapped
            cluster.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#demo"
              className="inline-flex items-center gap-2 rounded-xl bg-bg-primary px-6 py-3 text-sm font-semibold text-text-inverse shadow-md transition-all hover:bg-bg-primary-hover"
            >
              Request a Live Demo
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#product"
              className="inline-flex items-center gap-2 rounded-xl border border-border-emphasis bg-bg-surface px-6 py-3 text-sm font-semibold text-text-primary shadow-sm transition-colors hover:border-border-brand hover:text-text-brand"
            >
              Explore Capabilities
            </a>
          </div>

          <p className="mt-4 text-xs text-text-secondary">
            Built for legal, healthcare, finance, defense, and high-trust teams where
            commercial cloud AI cannot go.
          </p>
        </div>

        {/* Interactive Desktop App Simulator */}
        <div className="mt-12 rounded-3xl border border-border-default bg-bg-surface shadow-lg overflow-hidden">
          {/* Window Chrome + Interactive Mode Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-default bg-bg-page px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-bg-danger/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-bg-warning/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-bg-success/70" />
              <span className="ml-2 text-xs font-semibold text-text-secondary">
                Transverz Desktop · Private Workspace
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Product workflow preview">
              {HERO_TABS.map((tab) => {
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                      selected
                        ? "bg-bg-primary text-text-inverse shadow-sm"
                        : "border border-border-default bg-bg-surface text-text-secondary hover:border-border-brand hover:text-text-primary"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stage Body */}
          <div className="p-5 sm:p-8">
            {activeTab === "capture" && (
              <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] animate-fade-in">
                <div className="rounded-2xl border border-border-default bg-bg-page p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-bg-danger" />
                      <span className="text-xs font-semibold uppercase tracking-widest text-bg-danger">
                        Silent Capture Active
                      </span>
                    </div>
                    <span className="rounded-full border border-border-brand bg-bg-brand-surface px-3 py-0.5 text-xs font-semibold text-text-brand">
                      Mic + System Audio · No Bot in Call
                    </span>
                  </div>

                  <h2 className="mt-4 text-xl font-bold text-text-primary">
                    Series B Diligence & Security Architecture Review
                  </h2>

                  <div className="mt-5 rounded-2xl border border-border-default bg-bg-surface px-5 py-6 text-center">
                    <div className="font-mono text-4xl font-semibold tracking-wider text-text-primary">
                      00:42:18
                    </div>
                    <div className="mt-5 flex h-12 items-center justify-center gap-1">
                      {WAVE_BARS.map((h, i) => (
                        <div
                          key={i}
                          className="w-1 rounded-full bg-text-brand animate-waveform-bar"
                          style={{
                            height: `${h}%`,
                            animationDelay: `${-(i * 0.05)}s`,
                            animationDuration: `${0.75 + (i % 4) * 0.12}s`,
                          }}
                        />
                      ))}
                    </div>

                    <div className="mt-5 rounded-xl border border-border-brand/40 bg-bg-brand-surface/60 p-4 text-left">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-text-brand">
                          Live Transcription
                        </span>
                        <div className="flex gap-1.5">
                          <span className="rounded-full bg-bg-surface px-2 py-0.5 text-[11px] font-semibold text-text-brand">
                            Elena Vance
                          </span>
                          <span className="rounded-full bg-bg-surface px-2 py-0.5 text-[11px] font-semibold text-text-brand">
                            Marcus Chen
                          </span>
                        </div>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-text-primary">
                        &ldquo;We can deploy the entire speech and vector stack inside
                        your VPC so raw audio never touches an external API.&rdquo;
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-4">
                  <div className="rounded-2xl border border-border-default bg-bg-page p-5">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-text-brand">
                      <Mic className="h-4 w-4" />
                      Why Teams Switch From Bots
                    </div>
                    <ul className="mt-3 space-y-2.5 text-sm text-text-secondary">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-text-brand" />
                        <span>
                          Remote participants hear natural conversation—no &ldquo;AI
                          Notetaker joined the room&rdquo; distraction.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-text-brand" />
                        <span>
                          15-second disk chunks protect multi-hour meetings even if Wi-Fi
                          drops or your battery dies.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-text-brand" />
                        <span>
                          Custom glossary biases acronyms, deal codenames, and names in
                          real time.
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-border-brand/30 bg-bg-brand-surface p-4 text-xs text-text-brand">
                    <strong className="font-semibold">Crash-Proof Storage:</strong> Local
                    disk buffer synced · 0 pending chunks · 40 languages supported
                  </div>
                </div>
              </div>
            )}

            {activeTab === "audio-qa" && (
              <div className="grid gap-6 lg:grid-cols-2 animate-fade-in">
                <div className="rounded-2xl border border-border-default bg-bg-page p-5">
                  <div className="flex items-center justify-between border-b border-border-default pb-3">
                    <span className="text-sm font-semibold text-text-primary">
                      Synchronized Transcript & Playback
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-bg-brand-surface px-2.5 py-1 text-xs font-semibold text-text-brand">
                      <Volume2 className="h-3.5 w-3.5" />
                      1.25x · 14:22 / 48:10
                    </span>
                  </div>

                  <div className="mt-4 space-y-3">
                    <div className="rounded-xl border border-border-brand bg-bg-brand-surface/70 p-3.5">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="inline-flex items-center gap-1 font-mono font-semibold text-text-brand">
                          <Play className="h-3 w-3" /> 14:18
                        </span>
                        <span className="font-semibold text-text-brand">
                          Elena Vance (Renamed across meeting)
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-text-primary">
                        &ldquo;Legal cannot approve external SaaS storage for M&A
                        diligence calls. It has to stay in our VPC.&rdquo;
                      </p>
                    </div>

                    <div className="rounded-xl border border-border-default bg-bg-surface p-3.5">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-mono text-text-secondary">14:39</span>
                        <span className="font-semibold text-text-primary">
                          Marcus Chen
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-text-secondary">
                        &ldquo;Confirmed. Target pilot is 45 seats starting January 12,
                        assuming on-prem Helm deployment passes pen test.&rdquo;
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-border-default bg-bg-page p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <AudioLines className="h-4 w-4 text-text-brand" />
                      <span className="text-sm font-semibold text-text-primary">
                        Ask Recording (Direct Multimodal Audio Q&A)
                      </span>
                    </div>
                    <span className="rounded-full bg-bg-success-disabled px-2.5 py-0.5 text-[11px] font-semibold text-bg-success">
                      Audio Q&A Ready
                    </span>
                  </div>

                  <div className="mt-4 space-y-3">
                    <div className="rounded-xl bg-bg-surface p-3 text-xs text-text-secondary border border-border-default">
                      <strong className="text-text-primary">Question:</strong> Did Marcus
                      sound certain about the January 12 pilot date, or was there a
                      condition?
                    </div>
                    <div className="rounded-xl border border-border-brand/40 bg-bg-brand-surface p-3.5 text-sm text-text-primary">
                      <p className="leading-relaxed">
                        Listening to the audio between 14:35–14:52, Marcus speaks
                        decisively on the 45-seat count, but pauses briefly before
                        making January 12 explicitly contingent on completing the
                        on-prem pen test first.
                      </p>
                      <p className="mt-2 font-mono text-[11px] text-text-brand">
                        Analyzed raw audio clip (14:00–15:00) · Direct waveform grounding
                      </p>
                    </div>

                    <label className="flex cursor-pointer items-center gap-2 text-xs text-text-secondary">
                      <input
                        type="checkbox"
                        checked={playheadScoped}
                        onChange={(e) => setPlayheadScoped(e.target.checked)}
                        className="h-3.5 w-3.5 accent-[#156970]"
                      />
                      Scope question to ±30s around current playhead (14:22)
                    </label>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "insights" && (
              <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] animate-fade-in">
                <div className="rounded-2xl border border-border-brand/30 bg-bg-brand-surface p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-text-brand">
                    <Sparkles className="h-4 w-4" />
                    Executive Summary
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-text-primary">
                    Security and legal leadership aligned on deploying Transverz inside
                    the enterprise VPC to eliminate external meeting bots and protect
                    privileged diligence calls. Engineering committed to a 45-seat pilot
                    pending penetration testing.
                  </p>
                  <ul className="mt-4 space-y-1.5 text-xs text-text-secondary">
                    <li>• Export-ready in Markdown, TXT, SRT, VTT, and WAV</li>
                    <li>• Full-meeting map-reduce prevents late-call truncation</li>
                  </ul>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-border-default bg-bg-page p-4">
                    <span className="inline-block rounded-full bg-bg-info-disabled px-2.5 py-0.5 text-[11px] font-semibold text-bg-info">
                      DECISION · HIGH PRIORITY
                    </span>
                    <p className="mt-2 text-sm font-medium text-text-primary">
                      Adopt single-tenant VPC deployment with local audio custody.
                    </p>
                    <p className="mt-2 text-xs text-text-secondary">
                      Elena Vance · Pinned to 14:18
                    </p>
                  </div>

                  <div className="rounded-2xl border border-border-default bg-bg-page p-4">
                    <span className="inline-block rounded-full bg-bg-success-disabled px-2.5 py-0.5 text-[11px] font-semibold text-bg-success">
                      ACTION ITEM
                    </span>
                    <p className="mt-2 text-sm font-medium text-text-primary">
                      Complete Helm security pen test before Jan 12 rollout.
                    </p>
                    <p className="mt-2 text-xs text-text-secondary">
                      Assignee: Marcus Chen · Due Jan 8
                    </p>
                  </div>

                  <div className="rounded-2xl border border-border-default bg-bg-page p-4">
                    <span className="inline-block rounded-full bg-bg-danger-disabled px-2.5 py-0.5 text-[11px] font-semibold text-bg-danger">
                      PAIN POINT
                    </span>
                    <p className="mt-2 text-sm font-medium text-text-primary">
                      Client NDAs prohibit commercial notetaker bots on calls.
                    </p>
                    <p className="mt-2 text-xs text-text-secondary">
                      Pinned to 06:12
                    </p>
                  </div>

                  <div className="rounded-2xl border border-border-default bg-bg-page p-4">
                    <span className="inline-block rounded-full bg-bg-warning-disabled px-2.5 py-0.5 text-[11px] font-semibold text-bg-warning">
                      FOLLOW-UP
                    </span>
                    <p className="mt-2 text-sm font-medium text-text-primary">
                      Add internal project codenames to custom organization glossary.
                    </p>
                    <p className="mt-2 text-xs text-text-secondary">
                      Pinned to 31:04
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "second-brain" && (
              <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] animate-fade-in">
                <div className="rounded-2xl border border-border-default bg-bg-page p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-text-brand">
                      <GitBranch className="h-4 w-4" />
                      Conversational Second Brain
                    </div>
                    <span className="rounded-full bg-bg-surface px-2.5 py-0.5 text-[11px] font-medium text-text-secondary border border-border-default">
                      Latest Weighted · Grounded
                    </span>
                  </div>

                  <div className="mt-3 rounded-xl bg-bg-surface p-3 text-sm font-medium text-text-primary border border-border-default">
                    &ldquo;What security conditions did Legal set for the Q1 pilot?&rdquo;
                  </div>

                  <div className="mt-3 rounded-xl border border-border-brand/40 bg-bg-surface p-4 text-sm leading-relaxed text-text-primary">
                    Legal required two non-negotiables: raw audio must stay inside your
                    VPC boundary without third-party cloud retention{" "}
                    <button
                      type="button"
                      onClick={() => setHighlightedTurn("S1")}
                      className={`mx-0.5 inline-flex items-center rounded border px-1.5 py-0.5 font-mono text-[11px] font-semibold transition-colors ${
                        highlightedTurn === "S1"
                          ? "border-border-brand bg-bg-primary text-text-inverse"
                          : "border-border-brand bg-bg-brand-surface text-text-brand"
                      }`}
                    >
                      [S1]
                    </button>
                    , and the 45-seat rollout is gated on finishing the Helm pen test by
                    January 8{" "}
                    <button
                      type="button"
                      onClick={() => setHighlightedTurn("S2")}
                      className={`mx-0.5 inline-flex items-center rounded border px-1.5 py-0.5 font-mono text-[11px] font-semibold transition-colors ${
                        highlightedTurn === "S2"
                          ? "border-border-brand bg-bg-primary text-text-inverse"
                          : "border-border-brand bg-bg-brand-surface text-text-brand"
                      }`}
                    >
                      [S2]
                    </button>
                    .
                    <p className="mt-2.5 text-[11px] text-text-secondary">
                      Click [S1] or [S2] to inspect the exact cited audio turn →
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div
                    onClick={() => setHighlightedTurn("S1")}
                    className={`cursor-pointer rounded-2xl border p-4 transition-all ${
                      highlightedTurn === "S1"
                        ? "border-border-brand bg-bg-brand-surface shadow-sm"
                        : "border-border-default bg-bg-page hover:border-border-brand"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-semibold text-text-brand">
                        [S1] Decision · 14:18
                      </span>
                      <span className="text-text-secondary">2 days ago</span>
                    </div>
                    <p className="mt-1 text-xs font-semibold text-text-primary">
                      Series B Diligence & Security Review — Elena Vance
                    </p>
                    <p className="mt-1 text-xs text-text-secondary">
                      &ldquo;Legal cannot approve external SaaS storage... It has to stay
                      in our VPC.&rdquo;
                    </p>
                  </div>

                  <div
                    onClick={() => setHighlightedTurn("S2")}
                    className={`cursor-pointer rounded-2xl border p-4 transition-all ${
                      highlightedTurn === "S2"
                        ? "border-border-brand bg-bg-brand-surface shadow-sm"
                        : "border-border-default bg-bg-page hover:border-border-brand"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-semibold text-text-brand">
                        [S2] Action Item · 14:39
                      </span>
                      <span className="text-text-secondary">2 days ago</span>
                    </div>
                    <p className="mt-1 text-xs font-semibold text-text-primary">
                      Platform Architecture Sync — Marcus Chen
                    </p>
                    <p className="mt-1 text-xs text-text-secondary">
                      &ldquo;Target pilot is 45 seats starting Jan 12, assuming Helm pen
                      test completes.&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
