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
    question: "Why are organizations migrating from Informatica to the Databricks Lakehouse?",
    answer:
      "Organizations migrate from Informatica PowerCenter and IDMC to Databricks to escape rigid single-server bottlenecks, escalating core/IPU licensing renewals, and PowerCenter end-of-support timelines. Databricks unifies PySpark engineering, Delta Live Tables, Photon SQL warehousing, streaming, and AI on open Delta Lake storage governed by Unity Catalog—cutting Total Cost of Ownership (TCO) by up to 60%.",
  },
  {
    id: 2,
    serial: "QUESTION 02",
    question: "How does Softree convert Informatica XML mappings into PySpark and Delta Live Tables?",
    answer:
      "Softree combines automated transpilation accelerators (including Databricks Lakebridge) with senior offshore Databricks engineers. We parse PowerCenter XML exports and translate Source Qualifiers, Expressions, Routers, Aggregators, and Update Strategies into vectorized PySpark DataFrames, Spark SQL, and declarative Delta Live Tables (DLT) across Bronze, Silver, and Gold Medallion layers.",
  },
  {
    id: 3,
    serial: "QUESTION 03",
    question: "Does Softree provide offshore engineering teams and white-label delivery for Informatica to Databricks?",
    answer:
      "Yes. Softree provides dedicated offshore Databricks and Informatica ETL squads based in India. We work directly with client data teams or act as a 100% white-label delivery partner for global consulting firms, Databricks partners, and system integrators—delivering a 60–70% cost advantage, faster sprint velocity, and strict NDA governance.",
  },
  {
    id: 4,
    serial: "QUESTION 04",
    question: "How are Informatica Lookups, Update Strategy, and SCD Type 2 handled in Delta Lake?",
    answer:
      "Stateful Informatica Lookup caches, Unconnected Lookups, and Update Strategy transformations are refactored into broadcast Spark joins and ACID-compliant Delta Lake MERGE INTO pipelines. Slowly Changing Dimensions (SCD Type 1 and Type 2) are implemented cleanly using Delta Live Tables APPLY CHANGES INTO or optimized Spark SQL merge patterns.",
  },
  {
    id: 5,
    serial: "QUESTION 05",
    question: "What happens to Informatica Workflows, pmcmd shell scripts, and parameter files?",
    answer:
      "PowerCenter Workflows, worklets, event-wait tasks, and pmcmd shell scripts are modernized into Databricks Workflows and Lakeflow Jobs with DAG dependencies, retries, and webhook alerts. Parameter files (.prm) and credentials are transitioned into Databricks job parameters, Secrets scopes, and Azure Key Vault / AWS Secrets Manager.",
  },
  {
    id: 6,
    serial: "QUESTION 06",
    question: "How is Informatica Data Quality (IDQ) and EDC governance mapped to Databricks?",
    answer:
      "Informatica Data Quality (IDQ) rules are embedded directly into Delta Live Tables using native DLT Expectations to drop, quarantine, or alert on bad records inline. Metadata, access controls, and lineage from Informatica EDC/Axon are migrated into Databricks Unity Catalog for centralized row/column security and automated end-to-end lineage.",
  },
  {
    id: 7,
    serial: "QUESTION 07",
    question: "How do you guarantee 100% data parity and zero logic drift during cutover?",
    answer:
      "We execute a structured parallel dual-run validation framework (including Lakebridge reconciliation). Both legacy Informatica workflows and new Databricks pipelines process identical production source feeds, while automated QA checks verify row counts, column checksums, null behavior, and SLA timings before retiring Informatica.",
  },
  {
    id: 8,
    serial: "QUESTION 08",
    question: "Do you audit and retire unused Informatica workflows before migrating?",
    answer:
      "Yes. Before writing any PySpark or DLT code, our offshore team runs automated repository discovery on your PowerCenter/IDMC metadata. Typically 30% to 40% of legacy workflows are obsolete or redundant—we help retire dead pipelines first so you only migrate active, business-critical workloads.",
  },
];
