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
    question: "Why are organizations migrating from Azure Synapse Analytics to Databricks?",
    answer:
      "Organizations migrate from Azure Synapse to Databricks to replace fragmented SQL pools, Spark pools, and pipelines with a single unified Lakehouse platform. Databricks eliminates rigid DWU capacity provisioning, provides open Delta Lake storage on ADLS Gen2 without vendor lock-in, delivers sub-second Photon SQL performance, and natively supports machine learning, LLM pipelines, and Unity Catalog governance—reducing Total Cost of Ownership (TCO) by up to 55%.",
  },
  {
    id: 2,
    serial: "QUESTION 02",
    question: "How does Softree convert Synapse Dedicated SQL Pool T-SQL and stored procedures?",
    answer:
      "Softree combines automated SQL translation accelerators (including Databricks Lakebridge) with senior offshore Databricks engineers. We systematically refactor Synapse T-SQL stored procedures, dynamic SQL, cursors, and MPP-specific DDL (DISTRIBUTION = HASH, CLUSTERED COLUMNSTORE INDEX) into vectorized PySpark DataFrames, ANSI-compliant Databricks SQL, and Delta Liquid Clustering—eliminating row-by-row processing bottlenecks.",
  },
  {
    id: 3,
    serial: "QUESTION 03",
    question: "Does Softree provide offshore engineering teams and white-label delivery for Synapse migration?",
    answer:
      "Yes. Softree provides dedicated offshore Databricks and Azure data engineering squads based in India. We work directly with client data teams or act as a 100% white-label delivery partner for global consulting firms, Databricks partners, and Microsoft system integrators—delivering a 60–70% cost advantage, accelerated sprint velocity, and strict NDA governance.",
  },
  {
    id: 4,
    serial: "QUESTION 04",
    question: "How do you modernize Synapse PolyBase, CETAS, and Azure Data Factory pipelines?",
    answer:
      "Legacy Synapse PolyBase external tables and CETAS ingestion scripts are modernized into Databricks Auto Loader (cloudFiles) and Delta Live Tables across Bronze, Silver, and Gold Medallion layers. Synapse Pipelines and ADF JSON orchestrations are compiled into modular Databricks Workflows and Lakeflow Jobs with built-in retry policies and automated alerting.",
  },
  {
    id: 5,
    serial: "QUESTION 05",
    question: "Can we migrate Azure Synapse Spark Pools and PySpark notebooks without rewriting from scratch?",
    answer:
      "Yes. Because both platforms share an Apache Spark foundation, existing Synapse Spark notebooks migrate smoothly to Databricks Runtime (DBR) with Photon acceleration. Our offshore engineers update Synapse-specific utilities (mssparkutils) to Databricks dbutils, redirect Linked Services to Unity Catalog External Locations and Azure Key Vault, and tune cluster autoscaling.",
  },
  {
    id: 6,
    serial: "QUESTION 06",
    question: "How do you ensure zero downtime and 100% data parity during cutover?",
    answer:
      "We leverage Databricks Lakehouse Federation to query legacy Synapse Dedicated SQL Pools directly during a structured parallel dual-run phase. Both Synapse and Databricks execute concurrently against identical ADLS Gen2 feeds, while automated validation scripts compare row counts, column checksums, and Power BI report outputs before retiring DWU pools.",
  },
  {
    id: 7,
    serial: "QUESTION 07",
    question: "How is security and RBAC migrated from Azure Synapse to Unity Catalog?",
    answer:
      "We map Synapse workspace RBAC, SQL database roles, and ADLS Gen2 ACLs directly into Databricks Unity Catalog. Unity Catalog centralizes fine-grained table, row, and column-level access controls alongside automated end-to-end data lineage across notebooks, SQL warehouses, and AI models.",
  },
  {
    id: 8,
    serial: "QUESTION 08",
    question: "What happens to downstream Power BI semantic models and reports?",
    answer:
      "Power BI datasets and reports connect seamlessly to serverless Databricks SQL Warehouses using the native Power BI Databricks connector. With Photon acceleration and Gold-layer Delta tables, Power BI dashboards achieve faster DirectQuery and Import refresh performance without Synapse concurrency queuing.",
  },
];
