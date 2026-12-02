import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  GitBranch,
  HardDrive,
  Layers,
  Tag,
  Users,
} from "lucide-react";
import { useState } from "react";

import { DEPLOYMENT_MODES, GRAPH_EXPLORER_DATA } from "../data/productData";

const DEPLOY_ICONS = {
  airgapped: HardDrive,
  vpc: Cloud,
  hybrid: Layers,
};

export default function SecondBrainAndDeployment() {
  const [selectedNodeId, setSelectedNodeId] = useState(GRAPH_EXPLORER_DATA.nodes[0].id);
  const [selectedDeployId, setSelectedDeployId] = useState(DEPLOYMENT_MODES[0].id);

  const activeNode =
    GRAPH_EXPLORER_DATA.nodes.find((n) => n.id === selectedNodeId) ||
    GRAPH_EXPLORER_DATA.nodes[0];
  const activeDeploy =
    DEPLOYMENT_MODES.find((d) => d.id === selectedDeployId) || DEPLOYMENT_MODES[0];

  return (
    <>
      {/* Second-Brain Knowledge Graph Section */}
      <section id="second-brain" className="border-t border-border-default bg-bg-surface py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-brand">
              The Second-Brain Approach
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
              From isolated transcripts to compounding institutional memory.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-text-secondary">
              Every meeting automatically enriches a connected graph of people, topics,
              and high-priority commitments—ranked by recency and salience, and backed
              by clickable audio proof.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            {/* Left: Interactive Knowledge Graph Nodes */}
            <div className="rounded-3xl border border-border-default bg-bg-page p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-default pb-4">
                <div className="flex items-center gap-2">
                  <GitBranch className="h-4 w-4 text-text-brand" />
                  <span className="text-sm font-semibold text-text-primary">
                    Interactive Second-Brain Explorer
                  </span>
                </div>
                <span className="text-xs text-text-secondary">
                  {GRAPH_EXPLORER_DATA.stats.sessions} Meetings ·{" "}
                  {GRAPH_EXPLORER_DATA.stats.insights} Insights
                </span>
              </div>

              <p className="mt-4 text-xs text-text-secondary">
                Select any entity in the graph to query your organization&apos;s memory:
              </p>

              <div className="mt-4 space-y-3">
                {GRAPH_EXPLORER_DATA.nodes.map((node) => {
                  const selected = node.id === selectedNodeId;
                  const NodeIcon =
                    node.type === "speaker"
                      ? Users
                      : node.type === "topic"
                        ? Tag
                        : CheckCircle2;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedNodeId(node.id)}
                      className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition-all ${
                        selected
                          ? "border-border-brand bg-bg-brand-surface shadow-sm"
                          : "border-border-default bg-bg-surface hover:border-border-brand"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                            selected
                              ? "bg-bg-primary text-text-inverse"
                              : "bg-bg-page text-text-brand"
                          }`}
                        >
                          <NodeIcon className="h-4 w-4" />
                        </span>
                        <div>
                          <div className="text-sm font-semibold text-text-primary">
                            {node.label}
                          </div>
                          <div className="text-xs text-text-secondary">{node.meta}</div>
                        </div>
                      </div>
                      <span className="rounded-full border border-border-default bg-bg-surface px-2.5 py-0.5 text-[11px] font-semibold uppercase text-text-brand">
                        {node.type}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Grounded Answer & Citations */}
            <div className="rounded-3xl border border-border-default bg-bg-page p-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-text-brand">
                Triggered Cross-Meeting Query
              </div>
              <div className="mt-2 rounded-2xl border border-border-default bg-bg-surface p-4 text-sm font-semibold text-text-primary">
                &ldquo;{activeNode.query}&rdquo;
              </div>

              <div className="mt-4 rounded-2xl border border-border-brand/40 bg-bg-surface p-5">
                <p className="text-sm leading-relaxed text-text-primary">
                  {activeNode.answer}
                </p>
                <div className="mt-4 space-y-2.5">
                  {activeNode.citations.map((cite) => (
                    <div
                      key={cite.code}
                      className="rounded-xl border border-border-default bg-bg-page p-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-mono font-semibold text-text-brand">
                          [{cite.code}] {cite.session} · {cite.time}
                        </span>
                        <span className="rounded-full bg-bg-brand-surface px-2 py-0.5 text-[11px] font-medium text-text-brand">
                          {cite.type}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs italic text-text-secondary">
                        &ldquo;{cite.quote}&rdquo;
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Connected vs Air-Gapped Approach Section */}
      <section id="deployment" className="border-t border-border-default bg-bg-page py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-brand">
                Connected & Sovereign Deployment
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
                Run 100% air-gapped on a laptop—or connected across your private cloud.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-text-secondary">
                Most AI tools force one cloud model on every team. Transverz separates
                the desktop recorder from the intelligence layer so you choose your exact
                custody boundary.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Deployment modes">
              {DEPLOYMENT_MODES.map((mode) => {
                const Icon = DEPLOY_ICONS[mode.id] || Cloud;
                const active = mode.id === selectedDeployId;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedDeployId(mode.id)}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all ${
                      active
                        ? "bg-bg-primary text-text-inverse shadow-sm"
                        : "border border-border-default bg-bg-surface text-text-secondary hover:border-border-brand hover:text-text-primary"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {mode.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 rounded-3xl border border-border-default bg-bg-surface p-6 shadow-sm sm:p-8">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <span className="inline-flex rounded-full bg-bg-brand-surface px-3 py-1 text-xs font-semibold text-text-brand">
                  {activeDeploy.tag}
                </span>
                <h3 className="mt-3 text-2xl font-bold text-text-primary">
                  {activeDeploy.headline}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  {activeDeploy.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {activeDeploy.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-text-primary"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-text-brand" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-center rounded-2xl border border-border-default bg-bg-page p-6">
                <div className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
                  Data Custody Flow
                </div>
                <div className="mt-4 space-y-3">
                  {activeDeploy.flow.map((step, index) => (
                    <div key={step} className="flex items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-bg-primary font-mono text-xs font-semibold text-text-inverse">
                        {index + 1}
                      </span>
                      <div className="flex flex-1 items-center justify-between rounded-xl border border-border-default bg-bg-surface px-4 py-3 text-sm font-semibold text-text-primary">
                        <span>{step}</span>
                        {index < activeDeploy.flow.length - 1 && (
                          <ArrowRight className="h-4 w-4 text-text-brand" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
