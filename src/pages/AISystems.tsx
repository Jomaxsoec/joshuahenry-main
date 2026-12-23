import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import TechBadge from "@/components/TechBadge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";
import { ArrowRight, Sparkles, Award } from "lucide-react";
import claudeCert from "@/assets/claude-cert.jpg";

const sections = [
  {
    id: "fundamentals",
    title: "Core AI Fundamentals",
    points: [
      "Next-token prediction as the basis of all model outputs",
      "Pretraining (language + knowledge) vs Fine-tuning (behavior, alignment, safety)",
      "Tokenization impact on latency and cost",
      "Temperature and output control",
      "Knowledge cutoff limitations",
    ],
    takeaway: "LLMs are probabilistic systems, not deterministic knowledge sources.",
  },
  {
    id: "limitations",
    title: "Model Limitations (Reality Check)",
    points: [
      "Hallucinations (especially in facts, citations, URLs)",
      "Context window limits → 'cliff effect' failures",
      "Working memory constraints",
      "'Letter vs Spirit' problem (literal vs intended meaning)",
      "No real-world awareness without external tools",
    ],
    takeaway: "Raw model output cannot be trusted without validation layers.",
  },
  {
    id: "prompts",
    title: "Prompt Engineering (Advanced)",
    points: [
      "Structured prompting (XML, sectioned inputs)",
      "Role-based instructions and constraint-driven prompts",
      "Prompt chaining for multi-step reasoning",
      "Prompt versioning and assistant prefilling",
      "Stop sequences and prompt caching for performance",
    ],
    takeaway: "When prompts become brittle → move logic into system design and tools.",
  },
  {
    id: "agents",
    title: "Agentic Workflows",
    points: [
      "Reason → Plan → Execute pipelines",
      "Single-agent (simpler) vs Multi-agent (flexible) trade-offs",
      "Patterns: Chaining, Routing, Parallel execution, Evaluator–Optimizer loops",
      "Workflows = reliability · Agents = flexibility",
    ],
    takeaway: "Choose workflows for reliability, agents for flexibility.",
  },
  {
    id: "tools",
    title: "Tool Calling & Orchestration",
    points: [
      "JSON schema design for deterministic tool usage",
      "Explicit input/output definitions",
      "Reducing ambiguity in tool selection",
      "Composite tools for controlled execution",
    ],
    takeaway: "Reliability comes from structured tool interfaces.",
  },
  {
    id: "mcp",
    title: "Model Context Protocol (MCP)",
    points: [
      "Architecture: Client (interface), Server (tools/resources/prompts), Host (runtime)",
      "Primitives: Tools (model-triggered), Resources (app-controlled), Prompts (workflows)",
      "Sampling, Roots (file boundaries), Transport (stdio, HTTP, SSE)",
      "MCP Inspector for debugging",
    ],
    takeaway: "MCP standardizes how models interact with external systems.",
  },
  {
    id: "rag",
    title: "Retrieval-Augmented Generation (RAG)",
    points: [
      "Pipeline: Chunking → Embeddings → Vector storage → Retrieval → Re-ranking → LLM",
      "Semantic search, BM25, Hybrid search",
      "RRF (Reciprocal Rank Fusion) for ranking fusion",
      "Contextual retrieval techniques",
    ],
    takeaway: "RAG enables efficient handling of large external knowledge sources.",
  },
  {
    id: "memory",
    title: "Context & Memory Management",
    points: [
      "Sliding window context handling",
      "Summarization of previous interactions",
      "Session-level memory persistence",
      "Preventing context overflow failures",
    ],
    takeaway: "Memory strategy defines the upper bound of conversation quality.",
  },
  {
    id: "reliability",
    title: "Error Handling & Reliability",
    points: [
      "Differentiating transient vs permanent failures",
      "Retry mechanisms and fallback strategies",
      "Tool failure handling",
    ],
    takeaway: "Production-grade systems are defined by their failure modes.",
  },
  {
    id: "system-design",
    title: "System Design for LLM Applications",
    points: [
      "Separation of concerns: prompts, business logic, tools",
      "Latency vs accuracy trade-offs",
      "Cost optimization strategies",
      "Secure API key management",
      "Streaming responses and conversation state management",
    ],
    takeaway: "Architecture matters more than any single prompt.",
  },
  {
    id: "evals",
    title: "Evaluation & Debugging",
    points: [
      "Pipeline: Dataset → Execution → Grading → Iteration",
      "Model-based graders and code-based validation",
      "Hallucination detection",
    ],
    takeaway: "Continuous improvement requires measurable evaluation loops.",
  },
  {
    id: "fluency",
    title: "AI Fluency — 4D Framework",
    points: [
      "Delegation → deciding what AI should handle",
      "Description → structuring instructions effectively",
      "Discernment → evaluating outputs critically",
      "Diligence → responsible and safe usage",
      "Human-in-the-loop systems and transparency",
    ],
    takeaway: "Evaluate both process and outcome.",
  },
];

const pipelines = [
  {
    title: "RAG Pipeline",
    steps: ["Chunking", "Embeddings", "Vector Store", "Retrieval", "Re-ranking", "LLM"],
  },
  {
    title: "Agent Workflow",
    steps: ["Reason", "Plan", "Execute", "Observe", "Iterate"],
  },
  {
    title: "Tool Execution",
    steps: ["Model", "Tool Decision", "Tool Call", "Backend", "Result", "Response"],
  },
];

const concepts = ["RAG", "MCP", "Agents", "Tool Calling", "Reliability", "Evals", "Streaming", "Hybrid Search", "Vector DB", "Claude", "FastAPI", "LangGraph"];

const AISystems = () => (
  <div className="min-h-screen pt-24 pb-12">
    <div className="container mx-auto px-4 max-w-5xl">
      <SectionHeading
        title="AI Systems Engineering"
        subtitle="Core knowledge and applied expertise — moving from prompt usage to production-grade AI system design."
      />

      {/* Credential card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <Card className="overflow-hidden border-primary/30 ring-1 ring-primary/20">
          <div className="grid md:grid-cols-[auto_1fr] gap-6 p-6 items-center">
            <img src={claudeCert} alt="Claude Certified Architect" className="w-full md:w-64 rounded-lg border border-border" />
            <div>
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-primary/15 text-primary border border-primary/30 mb-3">
                <Award className="w-3 h-3" /> Credential
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-2">Claude Certified Architect</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Anthropic certification covering production AI system design — agents, tool use, MCP, RAG, evaluation, and reliability engineering.
              </p>
              <div className="flex flex-wrap gap-2">
                {concepts.map((c) => (
                  <TechBadge key={c} label={c} variant="primary" />
                ))}
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Key shift accent */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12 grid md:grid-cols-3 gap-4"
      >
        {[
          { from: "Prompt usage", to: "AI system design" },
          { from: "Querying models", to: "Orchestrating workflows" },
          { from: "Generating outputs", to: "Engineering reliability" },
        ].map((s) => (
          <Card key={s.from} className="p-5 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground line-through">{s.from}</span>
              <ArrowRight className="w-4 h-4 text-primary shrink-0" />
              <span className="font-display font-semibold text-foreground">{s.to}</span>
            </div>
          </Card>
        ))}
      </motion.div>

      {/* Pipelines */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h3 className="font-display text-xl font-bold text-foreground mb-4 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" /> Architecture Pipelines
        </h3>
        <div className="space-y-4">
          {pipelines.map((p) => (
            <Card key={p.title} className="p-5">
              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-3">{p.title}</div>
              <div className="flex flex-wrap items-center gap-2">
                {p.steps.map((step, i) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="px-3 py-1.5 rounded-md bg-muted text-foreground text-sm font-medium border border-border">
                      {step}
                    </span>
                    {i < p.steps.length - 1 && <ArrowRight className="w-4 h-4 text-muted-foreground shrink-0" />}
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* Knowledge sections — collapsible */}
      <h3 className="font-display text-xl font-bold text-foreground mb-4">Knowledge Areas</h3>
      <Accordion type="multiple" className="space-y-3">
        {sections.map((s, i) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.03 }}
          >
            <AccordionItem value={s.id} className="bg-card border border-border rounded-lg px-5 card-hover">
              <AccordionTrigger className="font-display font-semibold text-foreground hover:no-underline">
                {s.title}
              </AccordionTrigger>
              <AccordionContent className="pt-2">
                <ul className="space-y-2 mb-4">
                  {s.points.map((p, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="bg-primary/5 border-l-2 border-primary rounded-r p-3">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-primary mb-1">Takeaway</div>
                  <p className="text-sm text-foreground">{s.takeaway}</p>
                </div>
              </AccordionContent>
            </AccordionItem>
          </motion.div>
        ))}
      </Accordion>

      {/* Final positioning */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-12"
      >
        <Card className="p-6 bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/30">
          <div className="text-[10px] font-bold uppercase tracking-wider text-primary mb-2">Positioning</div>
          <p className="text-foreground font-display text-lg leading-relaxed">
            Transitioned from an AI user to an AI systems engineer — focused on building scalable, reliable, and production-ready AI solutions.
          </p>
        </Card>
      </motion.div>
    </div>
  </div>
);

export default AISystems;
