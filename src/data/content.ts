/**
 * Single source of truth for all site copy and links.
 * Edit here — components stay presentational.
 */

export const profile = {
  name: "Raoof Naushad",
  role: "AI Solutions Architect",
  location: "Dubai, UAE",
  tagline:
    "I architect secure, agentic AI systems for regulated enterprises — LLM gateways, multi-agent platforms, and Document Intelligence at scale.",
  email: "raoofnaushad.7@gmail.com",
  resume: "/assets/raoof-naushad-resume.pdf",
  bio: [
    "AI Solutions Architect with 8+ years designing and delivering enterprise-grade AI — multi-agent platforms, secure LLM gateways, Document Intelligence pipelines, and RAG-based products.",
    "I lead architecture for regulated, compliance-heavy AI spanning data privacy, LLM security, microservices, vector search, and model orchestration — and I've scaled and managed the engineering teams that ship it to production.",
  ],
};

export const socials = {
  linkedin: "https://www.linkedin.com/in/raoofnaushad/",
  github: "https://github.com/raoofnaushad",
  medium: "https://raoofnaushad7.medium.com/",
  researchgate: "https://www.researchgate.net/profile/Raoof-Naushad-2",
  email: "mailto:raoofnaushad.7@gmail.com",
};

export const stats = [
  { value: "8+", label: "years in AI/ML" },
  { value: "13+", label: "engineers led" },
  { value: "Patent", label: "pending GenAI" },
  { value: "3", label: "publications" },
];

/** Hero terminal script — command + typed output lines. */
export const terminalScript: {
  cmd: string;
  out: { text: string; tone?: "green" | "cyan" | "amber" | "muted" | "fg" }[];
}[] = [
  {
    cmd: "whoami",
    out: [
      { text: "Raoof Naushad — AI Solutions Architect", tone: "fg" },
      { text: "8+ yrs · secure, agentic AI · regulated enterprise", tone: "muted" },
    ],
  },
  {
    cmd: "cat mission.txt",
    out: [
      {
        text: "Ship production AI that is private by design,",
        tone: "cyan",
      },
      { text: "agentic by architecture, and compliant by default.", tone: "cyan" },
    ],
  },
  {
    cmd: "ls ~/domains",
    out: [
      { text: "llm-gateway/   multi-agent/   doc-intelligence/", tone: "green" },
      { text: "hybrid-rag/    llm-security/  model-routing/", tone: "green" },
    ],
  },
  {
    cmd: "status",
    out: [{ text: "● Leading the AI Core at AsbiTech (Watar Partners)", tone: "amber" }],
  },
];

export type Capability = {
  id: string;
  title: string;
  blurb: string;
};

export const capabilities: Capability[] = [
  {
    id: "gateway",
    title: "Secure LLM Gateways",
    blurb:
      "PII/SPII anonymization, prompt-injection & jailbreak defense, and policy-driven model routing by data classification.",
  },
  {
    id: "agents",
    title: "Multi-Agent Platforms",
    blurb:
      "Claude-style assistants operating over private MCP tools — creating documents, dashboards, and scheduled tasks with fine-grained RBAC.",
  },
  {
    id: "docint",
    title: "Document Intelligence",
    blurb:
      "Azure-native pipelines (Functions, Service Bus, Event Grid, AI Search) for high-volume, event-driven extraction and understanding.",
  },
  {
    id: "rag",
    title: "Hybrid RAG",
    blurb:
      "Vector-first retrieval with optimized chunking, re-ranking, metadata strategy, and grounding evaluations you can trust.",
  },
];

export type Work = {
  company: string;
  org?: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  summary: string;
  points: string[];
  tags: string[];
};

export const work: Work[] = [
  {
    company: "AsbiTech",
    org: "Watar Partners",
    role: "AI Architect",
    period: "Sep 2025 — Present",
    location: "Dubai, UAE",
    current: true,
    summary:
      "Leading a 13+ engineer team building the AI Core of a wealth-management platform serving family offices and institutions across the GCC.",
    points: [
      "Architected a secure LLM Gateway with PII/SPII anonymization, prompt-injection defense, and policy-driven model routing based on invoked tools and data classification.",
      "Built a Claude-style agentic assistant operating entirely over private, internal MCP tools — creating documents, dynamic dashboards, and scheduled tasks in a fully private environment.",
      "Implemented fine-grained RBAC across every agentic use case, scoping retrieval and tool access to each user's entitlements.",
      "Deployed open-source models (Qwen, Kimi, DeepSeek) for private VNET/on-prem inference, cutting external-provider dependency and cost.",
      "Owned platform cost, reliability, and security (VNETs, Private Endpoints, Key Vault) with IaC across dev → staging → prod.",
    ],
    tags: ["LLM Gateway", "LangGraph", "MCP", "Azure AI Foundry", "RBAC", "Hybrid RAG"],
  },
  {
    company: "Royal Bank of Canada",
    org: "RBC",
    role: "Data & AI Architect",
    period: "Nov 2023 — Sep 2025",
    location: "Toronto, Canada",
    summary:
      "Invented and led enterprise GenAI patterns for Personal Banking under strict security and risk governance.",
    points: [
      "Invented and led a patent-pending GenAI Personal Statement generator producing narrative financial insights from client data.",
      "Implemented the SafeAI Adoption Process and an AI Onboarding Pattern, standardizing secure private-LLM inference across the enterprise.",
      "Mined 5M+ client records, enhancing LLMs with prompt engineering and RAG (chain-of-thought, RAPTOR) for a 23% faster pipeline.",
      "Built a Llama 3 8B function-calling PoC to replace an OpenAI-based app — a potential 96.3% cost-per-score reduction.",
    ],
    tags: ["GenAI", "RAG", "MLflow", "AWS", "Fine-tuning", "MLOps"],
  },
  {
    company: "Earlier",
    role: "Sr. Data Science Analyst · Data & ML Engineer",
    period: "2019 — 2023",
    location: "Factspan · UST Global — India",
    summary:
      "Built data & ML systems at scale before moving fully into AI architecture.",
    points: [
      "Factspan: PySpark on Azure Databricks transforming 5M daily records; automated testing framework (spot award for innovation).",
      "UST Global: BERT intent/entity NLP automating an IVR system; AWS Step Functions + Lambda pipeline with a 60% faster data load (UStar Award).",
    ],
    tags: ["PySpark", "Databricks", "BERT", "AWS", "NLP"],
  },
];

export type SkillGroup = { label: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  {
    label: "Generative AI",
    items: [
      "LangChain",
      "LangGraph",
      "LlamaIndex",
      "Vector DBs",
      "Azure AI Foundry",
      "MCP",
      "vLLM",
      "Ollama",
      "Hugging Face",
    ],
  },
  {
    label: "LLM Security & Governance",
    items: [
      "PII/SPII Anonymization",
      "Prompt-Injection Defense",
      "Data Classification & Routing",
      "RBAC",
      "Guardrails",
      "Grounding Evaluation",
    ],
  },
  {
    label: "Models",
    items: ["Anthropic", "OpenAI", "Qwen", "Kimi", "DeepSeek", "Llama", "Mistral"],
  },
  {
    label: "ML & Data",
    items: ["PyTorch", "TensorFlow", "NumPy", "Pandas", "spaCy", "Scikit-Learn"],
  },
  {
    label: "Databases",
    items: ["Postgres (pgvector)", "MongoDB", "Pinecone", "RDS", "MySQL"],
  },
  {
    label: "MLOps & Cloud",
    items: [
      "MLflow",
      "Docker",
      "FastAPI",
      "GitHub Actions",
      "Azure",
      "AWS",
      "Kubernetes",
    ],
  },
  {
    label: "Languages",
    items: ["Python", "Go", "SQL", "Bash", "R", "ReactJS", "NextJS"],
  },
];

export type Publication = {
  title: string;
  venue: string;
  authors: string;
  href: string;
  kind: "paper" | "oss";
};

export const publications: Publication[] = [
  {
    title:
      "Deep Transfer Learning for Land Use and Land Cover Classification: A Comparative Study",
    venue: "Sensors 2021, 21, 8083",
    authors: "Naushad, R.; Kaur, T.; Ghaderpour, E.",
    href: "https://doi.org/10.3390/s21238083",
    kind: "paper",
  },
  {
    title: "Plastic waste segregation using Raman spectroscopy",
    venue: "AIP Conference Proceedings",
    authors: "Naushad, R.; Vijayam, M. H.; Hassan, A. M.; Rashid, T. S.; Asha, S.",
    href: "https://doi.org/10.1063/5.0004262",
    kind: "paper",
  },
  {
    title: "Open Source Contributor — LlamaIndex",
    venue: "Open Source",
    authors: "Data framework for LLM applications",
    href: "https://github.com/run-llama/llama_index",
    kind: "oss",
  },
];

export const education = [
  {
    degree: "M.Sc. Computing & Data Analytics",
    school: "Saint Mary's University, Halifax",
    period: "2023 — 2024",
    detail: "4.2 / 4.3 GPA",
  },
  {
    degree: "B.Tech. Electronics & Computer Engineering",
    school: "APJ Abdul Kalam Technological University",
    period: "2015 — 2019",
    detail: "8.64 / 10 GPA",
  },
];
