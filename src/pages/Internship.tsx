import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import StatCard from "@/components/StatCard";
import ProjectCard from "@/components/ProjectCard";
import TechBadge from "@/components/TechBadge";

const toolCategories = [
  { title: "Languages", tools: ["Python", "SQL"], accent: "primary" as const },
  { title: "Big Data", tools: ["Apache Spark", "PySpark"], accent: "primary" as const },
  { title: "Cloud Platforms", tools: ["AWS", "Databricks"], accent: "primary" as const },
  { title: "Data Engineering", tools: ["ETL Pipelines", "Data Ingestion", "Data Transformation", "Incremental Loading", "SCD1 / SCD2"], accent: "primary" as const },
  { title: "AI Technologies", tools: ["LLMs", "CrewAI", "Ollama", "Agentic AI"], accent: "secondary" as const },
];

const engineeringWork = [
  "Designed and built ETL pipelines using Python and SQL for multi-source data integration",
  "Ingested JSON and flat-file datasets into production-grade databases",
  "Developed incremental data loading systems for efficient pipeline orchestration",
  "Implemented Slowly Changing Dimensions (SCD Type 1 and Type 2) for historical data tracking",
  "Built data collection systems using APIs and web scraping frameworks",
  "Authored advanced SQL queries for analytical reporting and data quality validation",
  "Transformed large-scale datasets using PySpark for distributed processing",
];

const Internship = () => (
  <div className="min-h-screen pt-24 pb-12">
    <div className="container mx-auto px-4">
      {/* Header */}
      <SectionHeading
        title="Data Engineering Internship"
        subtitle="Full Stack Data Professional Bootcamp · July 2025 – September 2025"
      />

      {/* Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
        <StatCard value="100" label="Days Intensive" />
        <StatCard value="32M+" label="Rows Processed" />
        <StatCard value="50+" label="Engineering Tasks" />
        <StatCard value="4" label="Production Projects" />
      </div>

      {/* Overview */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-card border border-border rounded-lg p-8 mb-16">
        <h3 className="font-display text-xl font-semibold text-primary mb-4">Program Overview</h3>
        <p className="text-muted-foreground leading-relaxed mb-4">
          A 100-day intensive bootcamp focused on building real-world data engineering competencies.
          The program covered the full data engineering lifecycle — from SQL fundamentals and Python
          scripting to distributed computing with Apache Spark, cloud platforms like AWS and Databricks,
          and AI experimentation with large language models.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          The curriculum included hands-on engineering tasks, real-world data pipeline development,
          collaborative hackathons, and a large-scale graduation project analyzing 32 million records
          from the life sciences industry.
        </p>
      </motion.div>

      {/* Technologies */}
      <div className="mb-16">
        <h3 className="font-display text-2xl font-bold text-foreground mb-6">Technologies & Tools</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {toolCategories.map((cat) => (
            <motion.div key={cat.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-card border border-border rounded-lg p-5">
              <h4 className="font-display text-sm uppercase tracking-wider text-muted-foreground mb-3">{cat.title}</h4>
              <div className="flex flex-wrap gap-2">
                {cat.tools.map((t) => <TechBadge key={t} label={t} variant={cat.accent} />)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Engineering Work */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-card border border-border rounded-lg p-8 mb-16">
        <h3 className="font-display text-xl font-semibold text-primary mb-4">Data Engineering Work</h3>
        <ul className="space-y-3">
          {engineeringWork.map((w, i) => (
            <li key={i} className="text-muted-foreground text-sm flex items-start gap-3">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
              {w}
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Big Data */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-card border border-border rounded-lg p-8 mb-16">
        <h3 className="font-display text-xl font-semibold text-primary mb-4">Big Data Experience</h3>
        <p className="text-muted-foreground leading-relaxed mb-4">
          Gained hands-on experience with distributed computing frameworks for processing data at scale.
          Leveraged Apache Spark and PySpark for parallelized data transformations, analytics, and
          pipeline orchestration across large datasets.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          The graduation project involved processing and analyzing a <span className="text-primary font-semibold">32-million-row dataset</span> from
          the medicinal cannabis industry — covering production metrics, inventory management, and
          market analytics using Spark on Databricks.
        </p>
      </motion.div>

      {/* Internship Projects */}
      <h3 className="font-display text-2xl font-bold text-foreground mb-6">Internship Projects</h3>
      <div className="grid md:grid-cols-2 gap-6 mb-16">
        <ProjectCard
          title="Medicinal Cannabis Production & Market Analysis"
          description="Graduation project analyzing 32M+ records for inventory management, demand forecasting, and revenue trend identification."
          tech={["Python", "SQL", "Spark", "Databricks"]}
          features={[
            "End-to-end pipeline from raw data to analytical output",
            "32 million row dataset processing and optimization",
            "Revenue trend analysis and product performance scoring",
          ]}
        />
        <ProjectCard
          title="AI Debate Bot"
          description="Multi-agent AI system enabling autonomous structured debates using locally-hosted LLMs."
          tech={["CrewAI", "LLaMA", "Ollama", "Python"]}
          features={[
            "Specialized agents: Debator, Opposer, and Judge",
            "Local LLM inference for privacy and performance",
            "Autonomous topic generation and argumentation",
          ]}
        />
        <ProjectCard
          title="Strategic Intelligence Agent"
          description="AI-driven competitive intelligence system for automated business insights extraction."
          tech={["Python", "Web Scraping", "AI", "NLP"]}
          features={[
            "Automated company data collection and analysis",
            "Competitive intelligence report generation",
            "Pre-sales strategy support automation",
          ]}
        />
        <ProjectCard
          title="Gamified Microlearning Platform"
          description="Interactive learning system with gamification mechanics for improved knowledge retention."
          tech={["Python", "Gamification", "EdTech"]}
          features={[
            "5-minute focused learning modules",
            "XP/coin reward system with progression tracking",
            "Adaptive assessments and quizzes",
          ]}
        />
      </div>

      {/* Hackathon */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-card border border-border rounded-lg p-8 mb-16">
        <h3 className="font-display text-xl font-semibold text-secondary mb-4">Hackathon Experience</h3>
        <p className="text-muted-foreground leading-relaxed">
          Participated in a <span className="text-secondary font-semibold">34-hour innovation challenge</span> focused on solving
          workplace inefficiencies using AI systems. Collaborated with cross-functional teams to
          design and build AI-powered solutions for automating workflows and enhancing organizational
          intelligence through data-driven decision making.
        </p>
      </motion.div>

      {/* Key Achievements */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h3 className="font-display text-2xl font-bold text-foreground mb-6">Key Achievements</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            "Completed 50+ hands-on engineering tasks across the data lifecycle",
            "Built multiple production-grade data pipelines and ETL systems",
            "Mastered big data technologies including Spark and Databricks",
            "Processed and analyzed a 32-million-row production dataset",
            "Developed AI-powered automation systems using LLMs and agentic frameworks",
            "Participated in a 34-hour AI innovation hackathon",
          ].map((a, i) => (
            <div key={i} className="bg-card border border-border rounded-lg p-4 flex items-start gap-3">
              <span className="mt-1 w-2 h-2 rounded-full bg-primary shrink-0" />
              <span className="text-muted-foreground text-sm">{a}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </div>
);

export default Internship;
