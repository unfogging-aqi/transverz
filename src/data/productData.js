export const HERO_TABS = [
  {
    id: "capture",
    label: "Silent Capture",
    badge: "Zero Bot Presence",
  },
  {
    id: "audio-qa",
    label: "Transcript & Ask Audio",
    badge: "Multimodal Audio Q&A",
  },
  {
    id: "insights",
    label: "Decisions & Insights",
    badge: "5 Structured Streams",
  },
  {
    id: "second-brain",
    label: "Second-Brain Search",
    badge: "Audio-Cited Memory",
  },
];

export const COMPARISON_ROWS = [
  {
    dimension: "Meeting Presence",
    commercial:
      "Forces an awkward third-party bot into Zoom, Teams, or Meet calls—announcing surveillance to clients and guests.",
    transverz:
      "Invisible native desktop capture records your microphone and remote system audio silently. Zero bots ever join your call.",
  },
  {
    dimension: "Data Custody & Privacy",
    commercial:
      "Uploads sensitive contracts, IP, pricing, and patient discussions to multi-tenant vendor clouds.",
    transverz:
      "Runs 100% on-device (air-gapped), inside your private VPC / Kubernetes cluster, or via your chosen model endpoints.",
  },
  {
    dimension: "Memory Architecture",
    commercial:
      "Leaves isolated per-meeting summaries in folders that nobody reads two weeks later.",
    transverz:
      "Compounds into a Second-Brain Knowledge Graph linking people, topics, decisions, and action items across every call.",
  },
  {
    dimension: "Truth & Citations",
    commercial:
      "Generic chatbots invent plausible answers or attach weak references when topics weren't discussed.",
    transverz:
      "Every answer cites clickable [S1] timestamps back to the exact spoken turn—and refuses to hallucinate when no source exists.",
  },
  {
    dimension: "Tone & Nuance Verification",
    commercial:
      "Text-only summaries lose hesitation, vocal confidence, and exact figures.",
    transverz:
      "Ask Recording listens directly to the raw audio waveform around any moment to verify metrics, intent, and tone.",
  },
  {
    dimension: "AI Economics & Lock-In",
    commercial:
      "Locked into one vendor's model quality, rate limits, and escalating per-seat SaaS markups.",
    transverz:
      "Hardware-aware model routing: free local models on laptops, NVIDIA Nemotron/vLLM on GPUs, or hybrid cloud fallback.",
  },
];

export const CAPABILITY_PILLARS = [
  {
    id: "capture",
    eyebrow: "01 · Capture Without Friction",
    title: "Every meeting captured silently, reliably, and offline-safe.",
    summary:
      "No calendar bots to kick out, no memory bloat on 3-hour marathons, and zero lost recordings if your laptop sleeps or Wi-Fi drops.",
    features: [
      {
        title: "Bot-Free Mic + System Audio",
        detail:
          "Captures both your microphone and remote call participants directly on macOS, Windows, and Linux.",
      },
      {
        title: "40+ Languages & Instant Translation",
        detail:
          "Auto-detects spoken language across 40 languages and optionally translates transcripts into your working language.",
      },
      {
        title: "Organization Glossary Biasing",
        detail:
          "Feed acronyms, product codenames, and recurring attendee names so specialized terms transcribe accurately on the first pass.",
      },
      {
        title: "Crash-Proof Local Recovery",
        detail:
          "Audio writes safely in 15-second disk chunks with automatic retry and one-click recovery if a call or machine is interrupted.",
      },
      {
        title: "Near-Field Solo Focus",
        detail:
          "Isolate the speaker closest to the microphone in open offices, airports, or clinical rooms to suppress background chatter.",
      },
      {
        title: "Live Captions While You Speak",
        detail:
          "Watch live transcription and active speaker tags stream in real time without slowing down your call.",
      },
    ],
  },
  {
    id: "intelligence",
    eyebrow: "02 · Speaker & Audio Intelligence",
    title: "Know who spoke, rename once, and interrogate the actual audio.",
    summary:
      "Clean, readable transcripts synchronized to the millisecond—paired with direct multimodal listening when text isn't enough.",
    features: [
      {
        title: "Up to 8-Speaker Attribution",
        detail:
          "Separates multi-party conversations into clear speaker turns and correlates active meeting participants automatically.",
      },
      {
        title: "One-Click Speaker Propagation",
        detail:
          "Rename a speaker once and watch transcripts, action-item owners, and your Knowledge Graph update everywhere instantly.",
      },
      {
        title: "Synchronized Playback & Speed Control",
        detail:
          "Click any sentence to jump straight to that millisecond in the audio at 1x to 2x playback speed.",
      },
      {
        title: "Ask Recording (Multimodal Audio Q&A)",
        detail:
          "Scope a question to ±30 seconds around your playhead and let the model listen directly to raw audio for tone, hesitation, or exact numbers.",
      },
      {
        title: "Filler Cleanup & Inline Editing",
        detail:
          "Strips verbal clutter automatically and lets teams refine wording while regenerating downstream summaries and search indexes.",
      },
      {
        title: "Universal Exports (.srt, .vtt, .md, .txt, .wav)",
        detail:
          "Export polished notes for Notion/Confluence, video subtitles, or raw audio files in a single click.",
      },
    ],
  },
  {
    id: "outcomes",
    eyebrow: "03 · Executive Outcomes",
    title: "Turn two-hour discussions into crisp decisions and accountable follow-through.",
    summary:
      "Built for leadership velocity—long meetings are processed completely without context truncation.",
    features: [
      {
        title: "Zero-Truncation Long-Meeting Summaries",
        detail:
          "Map-reduce processing reads multi-hour workshops end to end rather than silently chopping off the final 40 minutes.",
      },
      {
        title: "Dedicated Summary vs. Fast Chat Models",
        detail:
          "Batch summaries run on deeper reasoning models while interactive search stays instant on lightweight fast models.",
      },
      {
        title: "5 Typed Insight Streams",
        detail:
          "Automatically separates Decisions, Action Items, Pain Points, Follow-Ups, and Key Takeaways.",
      },
      {
        title: "Assignees, Deadlines & Priority Scoring",
        detail:
          "Action items capture who owns what by when, ranked by salience (High Priority vs. routine updates).",
      },
      {
        title: "Timestamp-Pinned Evidence",
        detail:
          "Every extracted decision links back to the exact spoken exchange that produced it.",
      },
      {
        title: "Real-Time Stage Progress",
        detail:
          "Track transcription, summary, and insight generation live as each piece finishes—no black-box waiting.",
      },
    ],
  },
  {
    id: "second-brain",
    eyebrow: "04 · Institutional Second Brain",
    title: "A living memory graph that gets smarter with every conversation.",
    summary:
      "Stop searching folders by date. Ask questions across months of meetings and verify every answer against spoken proof.",
    features: [
      {
        title: "Cross-Meeting Knowledge Graph",
        detail:
          "Automatically maps relationships between Meetings, Speakers, Topics, Decisions, and Action Items.",
      },
      {
        title: "Recency & Priority Awareness",
        detail:
          "Ask 'what changed this week' or 'what are our latest high-priority risks' and get recency-weighted answers.",
      },
      {
        title: "Multi-Turn Coreference & Follow-Ups",
        detail:
          "Ask natural follow-ups ('what did Priya say right after that?') with full conversational context and suggested next questions.",
      },
      {
        title: "Clickable [S1] Audio Citations",
        detail:
          "Every claim links directly to the exact source card and jumps straight into the recording at the right timestamp.",
      },
      {
        title: "No-Source Suppression Guarantee",
        detail:
          "If your meetings never covered a question, Transverz explicitly tells you instead of inventing citations.",
      },
      {
        title: "Hardware-Aware Efficiency",
        detail:
          "Automatically tunes itself for Apple Silicon laptops, CPU workstations, or multi-GPU enterprise servers.",
      },
    ],
  },
];

export const GRAPH_EXPLORER_DATA = {
  stats: { sessions: 48, speakers: 14, topics: 11, insights: 92 },
  nodes: [
    {
      id: "spk-elena",
      type: "speaker",
      label: "Elena Vance (GC)",
      meta: "18 meetings · 142 turns",
      query: "What were Elena Vance's latest compliance conditions across our vendor calls?",
      answer:
        "Across Tuesday's Enterprise Security Review [S1] and last week's Board Prep [S2], Elena insisted that audio recordings remain inside customer-controlled VPC storage with zero third-party model retention.",
      citations: [
        {
          code: "S1",
          session: "Enterprise Security Review",
          time: "14:22",
          type: "Decision · High Priority",
          quote:
            "We cannot sign off on any cloud SaaS that holds raw client audio outside our VPC boundary.",
        },
        {
          code: "S2",
          session: "Q4 Board & Risk Committee",
          time: "28:05",
          type: "Action Item · Elena Vance",
          quote:
            "Approve sovereign deployment architecture for regulated accounts before January pilot.",
        },
      ],
    },
    {
      id: "topic-deployment",
      type: "topic",
      label: "Private VPC Rollout",
      meta: "9 meetings · Active",
      query: "What did engineering and product decide on the Private VPC rollout timeline?",
      answer:
        "Engineering confirmed the Kubernetes Helm stack and S3/pgvector pipeline passed load verification [S1], and Product locked the first three hospital and legal pilots for Q1 [S2].",
      citations: [
        {
          code: "S1",
          session: "Platform Architecture Sync",
          time: "09:40",
          type: "Decision · High Priority",
          quote:
            "Stateless API pods with Celery GPU workers scale cleanly inside single-tenant VPCs.",
        },
        {
          code: "S2",
          session: "Enterprise GTM Weekly",
          time: "19:15",
          type: "Follow-Up · Marcus Chen",
          quote:
            "Send Helm deployment checklist and security brief to Meridian Health IT by Friday.",
        },
      ],
    },
    {
      id: "insight-pricing",
      type: "insight",
      label: "Air-Gap Enterprise Tier",
      meta: "Decision · 2 days ago",
      query: "Why did we create a dedicated Air-Gap Enterprise tier?",
      answer:
        "Two defense and M&A prospects could not pass security review with external AI APIs [S1]. Packaging on-device + local GPU inference unlocked six-figure annual contracts without procurement blockers [S2].",
      citations: [
        {
          code: "S1",
          session: "Meridian Diligence Debrief",
          time: "06:18",
          type: "Pain Point · High Priority",
          quote:
            "Their CISO banned Otter and Fireflies entirely—external bots and cloud transcription are non-starters.",
        },
        {
          code: "S2",
          session: "Founder Strategy Sync",
          time: "33:50",
          type: "Key Takeaway",
          quote:
            "Air-gapped sovereignty isn't a niche feature; it is our wedge into regulated enterprises.",
        },
      ],
    },
  ],
};

export const DEPLOYMENT_MODES = [
  {
    id: "airgapped",
    label: "100% Air-Gapped",
    tag: "On-Device Sovereignty",
    headline: "Zero bytes leave your laptop or isolated workstation.",
    description:
      "Ideal for executive boardrooms, privileged legal calls, flights, defense, and clinical environments where internet egress is prohibited or untrusted.",
    highlights: [
      "Local speech recognition, speaker separation, summarization, and vector search run entirely on-device",
      "Encrypted OS keychain credentials and local disk storage with automatic 7-day raw audio cleanup",
      "Works seamlessly with zero internet connection—recover and transcribe anytime",
    ],
    flow: ["Desktop Capture", "Local Speech & Diarization", "On-Device LLM & Vectors", "Local Second Brain"],
  },
  {
    id: "vpc",
    label: "Connected Private VPC",
    tag: "Enterprise Cloud / Kubernetes",
    headline: "Your teams collaborate on one shared sovereign stack inside your cloud.",
    description:
      "Deploy Transverz inside your own AWS, GCP, Azure, or on-prem data center with enterprise identity, horizontal scaling, and dedicated GPU inference.",
    highlights: [
      "Google & Microsoft Entra ID SSO with zero-token desktop browser isolation",
      "Your own Postgres + pgvector database, S3/MinIO object storage, and private vLLM / NVIDIA NIM GPUs",
      "Strict network boundaries, encrypted secrets at rest, and production fail-fast security checks",
    ],
    flow: ["Desktop Clients (SSO)", "Your VPC API & Workers", "Private GPU Cluster", "Team Second Brain"],
  },
  {
    id: "hybrid",
    label: "Connected Hybrid Mesh",
    tag: "Best-of-Both-Worlds Flexibility",
    headline: "Route every capability to the smartest or most cost-effective model.",
    description:
      "Pair fast cloud endpoints (OpenRouter or corporate AI gateways) for non-sensitive workflows with automatic circuit-broken fallback to local models.",
    highlights: [
      "Independent endpoint routing per task: chat, batch summary, embeddings, reranker, and transcription",
      "Automatic fallback to on-device models if an external provider hits rate limits or goes offline",
      "Hardware-aware tiering ensures MacBooks stay snappy while 24 GB+ GPUs unlock multimodal audio Q&A",
    ],
    flow: ["Desktop Capture", "Policy & Capability Router", "Cloud Gateway ↔ Local Fallback", "Cited Institutional Memory"],
  },
];

export const PRIVACY_PILLARS = [
  {
    title: "Invisible, Bot-Free Capture",
    detail:
      "Transverz captures system audio and mic locally—never injecting awkward third-party bots that alienate clients or trigger NDA violations.",
  },
  {
    title: "Zero Synthetic AI Guarantee",
    detail:
      "Production never fabricates transcripts, speaker labels, or vector matches. If a model isn't available or audio is silent, Transverz fails visibly instead of inventing output.",
  },
  {
    title: "No-Source Suppression",
    detail:
      "When your Second Brain doesn't have evidence in your recordings, it refuses to fabricate citations—preserving audit-grade executive trust.",
  },
  {
    title: "OS Keychain & Encrypted Secrets",
    detail:
      "Auth tokens never touch the UI renderer layer and are sealed in OS keychains; provider keys are Fernet-encrypted at rest on the server.",
  },
  {
    title: "Strict Network & SSRF Boundaries",
    detail:
      "Production mode enforces TLS verification, blocks metadata/SSRF redirects, disables dev shortcuts, and locks down CORS by default.",
  },
  {
    title: "Zero-Leakage Diagnostics",
    detail:
      "Troubleshooting bundles share timing and signal health without ever exposing API keys, raw audio bytes, or full meeting transcripts.",
  },
];

export const VERTICALS = [
  {
    id: "legal",
    name: "Legal & M&A",
    headline: "Preserve attorney-client privilege and strict NDA confidentiality.",
    blockedWhy:
      "External meeting bots expose client identities, and uploading deal negotiations to third-party SaaS clouds risks waiving privilege or violating client outside-counsel guidelines.",
    howTransverzWins:
      "Runs silently from counsel laptops or firm-hosted VPC servers with custom legal glossaries, verifiable [S1] timestamp citations for diligence memos, and zero external retention.",
    sampleQuery:
      "What indemnity cap did opposing counsel propose during the October 14 markup call?",
  },
  {
    id: "healthcare",
    name: "Healthcare & Biotech",
    headline: "Capture clinical, R&D, and tumor-board discussions without PHI leaving your walls.",
    blockedWhy:
      "Commercial AI notetakers often fail BAA/HIPAA boundaries, struggle with specialized biotech terminology, or require constant cloud egress.",
    howTransverzWins:
      "Deploy fully inside hospital infrastructure or air-gapped workstations, bias transcription with custom drug/protocol vocabularies, and keep every patient word under institutional custody.",
    sampleQuery:
      "Which exclusion criteria changes did Dr. Patel and Biostatistics agree to for Phase II?",
  },
  {
    id: "finance",
    name: "PE, VC & Financial Services",
    headline: "Turn founder calls, IC debates, and LP updates into a compounding firm brain.",
    blockedWhy:
      "Deal teams discuss MNPI, valuations, and portfolio metrics that cannot sit on consumer AI servers—and partners need exact numbers, not vague bullet points.",
    howTransverzWins:
      "Use Ask Recording to verify exact ARR/burn figures directly from audio tone, track IC action items across quarters, and keep proprietary deal flow strictly inside the firm.",
    sampleQuery:
      "Compare what the founder said about gross margin trajectory across our Seed and Series A calls.",
  },
  {
    id: "defense",
    name: "Defense & Regulated Industry",
    headline: "Meeting intelligence engineered to run where the internet cannot go.",
    blockedWhy:
      "ITAR, FedRAMP, and air-gapped R&D environments categorically block public SaaS transcription and external API calls.",
    howTransverzWins:
      "One-command local or private Kubernetes deployment using open-weight models (Parakeet, Whisper, Qwen3, NVIDIA Nemotron) completely inside your perimeter.",
    sampleQuery:
      "Summarize all high-priority blockers flagged in this week's hardware integration standups.",
  },
  {
    id: "product",
    name: "Product & Executive Teams",
    headline: "Never lose a customer insight or leadership decision across departments.",
    blockedWhy:
      "Customer discovery calls are ruined when a recording bot joins, and isolated summaries vanish across Slack and docs within days.",
    howTransverzWins:
      "Capture user interviews naturally without bots, connect customer pain points directly to roadmap decisions in the Knowledge Graph, and brief executives in seconds.",
    sampleQuery:
      "What top three pain points did enterprise prospects raise repeatedly over the last 30 days?",
  },
];
