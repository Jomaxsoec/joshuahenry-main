import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";

const corporateProjects = [
  {
    title: "DMP Builder — Clinical Data Management Plan Authoring",
    description: "Full-stack platform that drafts a clinical study's Data Management Plan from its uploaded source documents, with every statement traceable to a cited passage and a complete review, versioning, and audit workflow.",
    tech: ["FastAPI", "Claude (AWS Bedrock)", "Milvus", "PostgreSQL", "React", "TypeScript", "PyMuPDF", "Docker"],
    features: [
      "YAML source-to-section mapping defining which documents feed each plan field, with guardrails per field",
      "Hybrid retrieval in Milvus (dense embeddings + BM25) scoped to each study and source document",
      "Field-by-field LLM drafting with numbered citations — missing sources are flagged as gaps, never guessed",
      "Readiness matrix showing which sections can be drafted from the documents uploaded so far",
      "Section-level review and approval, plan versioning, and selective regeneration when a source changes",
      "Source viewer that highlights the exact cited passage in the PDF, plus a grounded AI assistant for Q&A and rewrites",
    ],
    accent: "primary" as const,
  },
  {
    title: "Abbott Coaching & Ranking Bot",
    description: "Dual-agent AI system to evaluate coaching quality (CONECTA framework) and rank managerial performance using hybrid retrieval across structured and unstructured enterprise data.",
    tech: ["FastAPI", "Claude (AWS Bedrock)", "PostgreSQL", "Milvus", "LangChain", "LangGraph"],
    features: [
      "Multi-agent architecture: Coaching Bot + Ranking Bot with intent-based routing",
      "Hybrid retrieval combining SQL queries and vector search",
      "Dynamic SQL generation with automated schema mapping",
      "Weighted scoring: 80% coaching quality (CONECTA) + 20% performance impact",
      "Auto-generated charts, tables, and qualitative tone analysis",
    ],
    accent: "primary" as const,
  },
  {
    title: "Medical Audio Transcription System",
    description: "High-accuracy medical transcription pipeline using parallel multi-model ASR and LLM-based fusion to handle noisy audio, regional accents, and clinical terminology.",
    tech: ["FastAPI", "AWS Transcribe Medical", "Voxtral Mini", "Claude (AWS Bedrock)", "LangChain", "LangGraph"],
    features: [
      "Parallel ASR processing across multiple transcription models",
      "LLM-based fusion layer merging outputs into refined transcripts",
      "Real-time streaming with automatic session recovery",
      "Structured medical report generation from raw audio",
      "Improved accuracy from ~70% to ~90% through model fusion",
    ],
    accent: "primary" as const,
  },
  {
    title: "DDA — Data Definition Agent",
    description: "LLM-powered analytics chatbot re-architected on Databricks with embedding-based retrieval and multi-agent orchestration for scalable insight generation.",
    tech: ["FastAPI", "Databricks", "Claude (AWS Bedrock)", "LangChain", "LangGraph", "Pydantic"],
    features: [
      "Migrated legacy system from OpenAI to Claude on AWS Bedrock",
      "Indexed embedding-based vector search inside Databricks",
      "Multi-agent system: chart generation, document summarization, custom Genie agent",
      "Chain-based orchestration for modular agent coordination",
      "Supports both textual insights and auto-generated visualizations",
    ],
    accent: "secondary" as const,
  },
];

const projects = [
  {
    title: "Medicinal Cannabis Production & Market Analysis",
    description: "End-to-end data pipeline analyzing 32 million records for inventory management, product demand forecasting, and revenue trend identification in the medicinal cannabis industry.",
    tech: ["Python", "SQL", "Spark", "Databricks", "PySpark"],
    features: [
      "Processed and analyzed 32M+ rows of production data",
      "Built complete pipeline from ingestion to analytical reporting",
      "Identified revenue trends and product performance metrics",
      "Implemented optimized data transformations for large-scale analytics",
    ],
    accent: "primary" as const,
  },
  {
    title: "AI Debate Bot",
    description: "A multi-agent AI debate system featuring autonomous agents that engage in structured debates on diverse topics.",
    tech: ["CrewAI", "LLaMA", "Ollama", "Python", "Agentic AI"],
    features: [
      "Multiple specialized agents: Debator, Opposer, and Judge",
      "Locally-hosted LLM inference via Ollama",
      "Generates autonomous debates with structured argumentation",
      "Built on CrewAI's multi-agent orchestration framework",
    ],
    accent: "primary" as const,
  },
  {
    title: "Strategic Intelligence Agent",
    description: "AI-driven business intelligence system that gathers and analyzes competitive data from public company sources.",
    tech: ["Python", "Web Scraping", "AI", "NLP"],
    features: [
      "Automated extraction of operational insights from company websites",
      "Competitive intelligence report generation",
      "Pre-sales and marketing strategy assistance",
      "Scalable web data collection pipeline",
    ],
    accent: "primary" as const,
  },
  {
    title: "Gamified Microlearning Platform",
    description: "An interactive learning platform that leverages gamification mechanics to enhance knowledge retention and engagement.",
    tech: ["Python", "Gamification", "EdTech"],
    features: [
      "5-minute focused learning modules",
      "XP and coin-based reward system",
      "Quizzes and adaptive assessments",
      "Structured learning streams and progression tracking",
    ],
    accent: "primary" as const,
  },
  {
    title: "Decentralized Energy Trading Platform",
    description: "Blockchain-based peer-to-peer energy trading system using Ethereum smart contracts for direct transactions without intermediaries.",
    tech: ["Ethereum", "Solidity", "ERC20", "Blockchain"],
    features: [
      "P2P energy trades via smart contracts",
      "ERC20 token-based credit system",
      "Eliminates intermediary dependency",
    ],
    accent: "secondary" as const,
  },
  {
    title: "Digital Forensics: Cyber Espionage Investigation",
    description: "Comprehensive digital forensics investigation simulating a cyber espionage attack scenario with full evidence collection and analysis.",
    tech: ["Airodump", "Snort", "Hashdeep", "Steganography"],
    features: [
      "Network monitoring and traffic analysis",
      "Hash verification and data integrity validation",
      "Steganographic data extraction",
    ],
    accent: "secondary" as const,
  },
  {
    title: "WhatsApp Activity Identification",
    description: "Network traffic analysis system for classifying in-app activities using deep learning on captured wireless packets.",
    tech: ["Airodump-ng", "DNN", "Python", "Network Analysis"],
    features: [
      "Wireless packet capture and labeling",
      "Deep Neural Network for activity classification",
      "Predictive modeling for network behavior",
    ],
    accent: "secondary" as const,
  },
  {
    title: "Knowledge Graph on Bio-Medical Data",
    description: "NLP-powered system for extracting medical entities from clinical text and building knowledge graphs for disease-symptom-treatment relationships.",
    tech: ["NLP", "Python", "COVID-19 Data", "Knowledge Graphs"],
    features: [
      "Medical text entity extraction",
      "Relationship mapping across diseases, symptoms, and treatments",
      "Built on COVID-19 clinical dataset",
    ],
    accent: "primary" as const,
  },
  {
    title: "Interactive Amazon Prime Dashboard",
    description: "Data visualization dashboard for analyzing movie release patterns, genre distribution, and rating trends on Amazon Prime.",
    tech: ["Data Visualization", "Python", "Analytics"],
    features: [
      "Genre and rating trend analysis",
      "Release date pattern visualization",
      "Interactive filtering and exploration",
    ],
    accent: "primary" as const,
  },
];

const Projects = () => (
  <div className="min-h-screen pt-36 pb-16">
    <div className="container mx-auto px-4">
      <SectionHeading title="Projects" subtitle="A collection of engineering work across AI, data, and security domains." />

      <div className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
            Corporate
          </span>
          <h3 className="font-display text-2xl font-bold text-foreground">Corporate POCs</h3>
        </div>
        <p className="text-muted-foreground text-sm mb-6 max-w-3xl">
          Production-grade proofs of concept built during professional engagements — multi-agent AI systems,
          hybrid retrieval pipelines, and LLM-powered analytics platforms.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          {corporateProjects.map((p) => (
            <ProjectCard key={p.title} {...p} />
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3 mb-6">
        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-secondary/10 text-secondary border border-secondary/20">
          Internship & College
        </span>
        <h3 className="font-display text-2xl font-bold text-foreground">Other Projects</h3>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>
    </div>
  </div>
);

export default Projects;
