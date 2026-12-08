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
    question: "Why should enterprises migrate from Databricks to Microsoft Fabric?",
    answer:
      "Organizations migrate from Databricks to Microsoft Fabric to eliminate dual-licensing overhead (DBU compute + cloud VM infrastructure charges), consolidate fragmented analytics silos into a unified SaaS lakehouse, and capitalize on native Microsoft 365, Power BI Direct Lake, and Azure Purview governance integrations. Microsoft Fabric provides predictable F-SKU capacity pricing, automated infrastructure management, and eliminates Spark cluster cold-start latency for BI workloads.",
  },
  {
    id: 2,
    serial: "QUESTION 02",
    question: "Can we migrate our Delta Lake tables without moving terabytes of raw data?",
    answer:
      "Yes. Microsoft Fabric natively supports Delta Lake / Parquet format as its core storage tier in OneLake. Using Fabric OneLake Shortcuts, you can instantly mount existing Azure Data Lake Storage (ADLS Gen2) or AWS S3 Delta tables directly into Microsoft Fabric Lakehouses without data duplication or expensive egress fees. When a physical migration is preferred, we execute delta log replication with zero data corruption.",
  },
  {
    id: 3,
    serial: "QUESTION 03",
    question: "How do you handle PySpark, Scala, and SQL Databricks Notebooks migration?",
    answer:
      "Softree refactors your PySpark, Spark SQL, and Scala notebooks to run natively within Microsoft Fabric Spark pools. We convert Databricks-specific commands (such as dbutils.fs, display(), dbutils.secrets, and Databricks runtime extensions) into standard Fabric Spark equivalents, Azure Key Vault secret references, and Fabric notebook orchestration utilities, ensuring 100% computational equivalence and zero logic drift.",
  },
  {
    id: 4,
    serial: "QUESTION 04",
    question: "How is Databricks Unity Catalog mapped to Microsoft Fabric governance?",
    answer:
      "We map Databricks Unity Catalog schemas, access control lists (ACLs), data lineage, and tag policies directly into Microsoft Purview and Fabric Workspaces/Domains. We configure granular Fabric Lakehouse table-level security, row-level security (RLS), and column-level security (CLS) within the SQL Analytics Endpoint, providing enterprise-grade zero-trust governance compliant with SOC 2, HIPAA, and GDPR.",
  },
  {
    id: 5,
    serial: "QUESTION 05",
    question: "How does migration impact our downstream Power BI and reporting performance?",
    answer:
      "Downstream reporting performance improves substantially. Rather than relying on Databricks SQL Warehouses with high concurrency queuing or fragile Power BI Import mode refreshes, Microsoft Fabric utilizes Direct Lake mode. Direct Lake reads Delta Parquet files directly from OneLake into the Power BI Analysis Services memory engine at lightning speed, eliminating refresh schedules and delivering sub-second query latency for billion-row tables.",
  },
  {
    id: 6,
    serial: "QUESTION 06",
    question: "What happens to our Databricks Workflows, Jobs, and Delta Live Tables (DLT)?",
    answer:
      "We migrate Databricks Workflows, scheduled cron jobs, and Delta Live Tables (DLT) into Microsoft Fabric Data Pipelines and Fabric Data Factory workflows. Declarative DLT pipelines are mapped into Fabric Medallion pipelines (Bronze, Silver, Gold) with automated quality checks, error-handling notification webhooks, and retry policies matching your SLA requirements.",
  },
  {
    id: 7,
    serial: "QUESTION 07",
    question: "What is the typical timeline and cost reduction achieved by this migration?",
    answer:
      "Typical enterprise migrations range from 4 to 12 weeks depending on the number of notebooks, pipelines, and data volume. Organizations routinely experience a 35% to 55% reduction in total cost of ownership (TCO) by retiring redundant Databricks DBUs, consolidating compute under unified Microsoft Fabric F-SKUs, and streamlining data engineering and BI licensing.",
  },
  {
    id: 8,
    serial: "QUESTION 08",
    question: "How does Softree guarantee zero business disruption during migration?",
    answer:
      "We implement a dual-run parallel validation methodology. Your Databricks pipelines continue running while the new Microsoft Fabric lakehouse pipelines run concurrently on production data feeds. We execute automated checksum, row-count, schema drift, and statistical reconciliation validations across both engines before switching cutover DNS and downstream reporting endpoints.",
  },
];
