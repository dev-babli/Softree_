export interface FAQItem {
  id: number;
  serial: string;
  question: string;
  answer: string;
}

export const faqs: FAQItem[] = [
  {
    id: 1,
    serial: "QUESTION 01",
    question: "Why are organizations migrating from Informatica PowerCenter to Alteryx?",
    answer:
      "Organizations migrate from Informatica PowerCenter to Alteryx Designer and Alteryx Server to replace rigid, IT-bottlenecked ETL infrastructure with analyst-friendly, visual workflow automation. Alteryx accelerates pipeline delivery with 300+ drag-and-drop data prep, spatial, and predictive tools while eliminating high Informatica core-based renewals and end-of-support risks.",
  },
  {
    id: 2,
    serial: "QUESTION 02",
    question: "How does Softree convert Informatica XML mappings into Alteryx (.yxmd) workflows?",
    answer:
      "Because Informatica XML repositories cannot be directly imported into Alteryx, Softree uses automated XML metadata parsers alongside senior offshore Alteryx engineers. We decompose PowerCenter mappings and sessions and translate Source Qualifiers, Expressions, Lookups, Joiners, Routers, and Aggregators into optimized Alteryx Input Data, Formula, Join, Find Replace, Filter, and Summarize tools inside clean .yxmd workflows.",
  },
  {
    id: 3,
    serial: "QUESTION 03",
    question: "Does Softree provide offshore engineering teams and white-label delivery for Informatica to Alteryx?",
    answer:
      "Yes. Softree provides dedicated offshore Alteryx and Informatica ETL squads based in India. We work directly with client analytics teams or act as a 100% white-label delivery partner for global consulting firms, Alteryx partners, and system integrators—delivering a 60–70% cost advantage, faster sprint velocity, and strict NDA governance.",
  },
  {
    id: 4,
    serial: "QUESTION 04",
    question: "How are Informatica mapplets, worklets, and parameter files (.prm) handled in Alteryx?",
    answer:
      "Reusable Informatica mapplets and worklets are re-architected as modular Alteryx Macros (.yxmc) so repeatable business logic remains centralized and maintainable. Legacy .prm parameter files and global variables are modernized using Alteryx Constants, Analytic App interfaces, environment variables, and Alteryx Data Connection Manager (DCM).",
  },
  {
    id: 5,
    serial: "QUESTION 05",
    question: "How do you prevent Alteryx Server worker bottlenecks for heavy ETL batch loads?",
    answer:
      "Shifting large-scale PowerCenter database pushdown jobs onto local Alteryx worker nodes can strain memory if poorly designed. Our offshore architects leverage Alteryx In-Database (In-DB) tools, optimized Join/Sort configurations, and cloud warehouse pushdown (Snowflake, Databricks, SQL Server) so heavy transformations run efficiently at scale.",
  },
  {
    id: 6,
    serial: "QUESTION 06",
    question: "How do you guarantee 100% data parity in rounding, null handling, and row counts?",
    answer:
      "Subtle engine differences in string padding, floating-point rounding, and null handling can cause output drift. We execute a parallel dual-run validation phase comparing legacy Informatica outputs against new Alteryx .yxmd results across historical datasets, verifying exact cell-level parity before retiring PowerCenter.",
  },
  {
    id: 7,
    serial: "QUESTION 07",
    question: "What happens to PowerCenter Workflow Manager schedules and pmcmd scripts?",
    answer:
      "Legacy Workflow Manager schedules, Workflow Monitor alerts, and pmcmd command scripts are transitioned to Alteryx Server (Gallery) schedules, worker node queues, and Alteryx Server REST APIs—complete with role-based access control and automated failure notifications.",
  },
  {
    id: 8,
    serial: "QUESTION 08",
    question: "Do you audit and purge obsolete Informatica workflows before migration?",
    answer:
      "Yes. Before building Alteryx workflows, our offshore team audits your PowerCenter repository metadata and execution history. Typically 30% to 40% of legacy mappings are unused or redundant—we help retire dead pipelines first so you only migrate active, high-value workloads.",
  },
];
