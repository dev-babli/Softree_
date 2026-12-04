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
    question: "Why are organizations migrating from Teradata to the Databricks Lakehouse?",
    answer:
      "Organizations migrate from Teradata to Databricks to escape rigid, hardware-bound MPP appliances, steep capacity-based licensing renewals, and vendor lock-in. Databricks decouples cloud object storage (ADLS Gen2, AWS S3, GCS) from elastic Photon compute, stores data in open Delta Lake format, and unifies SQL warehousing, PySpark engineering, streaming, and AI on one platform—cutting Total Cost of Ownership (TCO) by up to 60%.",
  },
  {
    id: 2,
    serial: "QUESTION 02",
    question: "How does Softree convert Teradata BTEQ scripts, macros, and SPL stored procedures?",
    answer:
      "Softree combines automated SQL translation accelerators (including Lakebridge) with senior offshore Databricks engineers. We systematically refactor Teradata BTEQ dot-commands (.IF ERRORCODE, .EXPORT, .IMPORT), volatile tables, macros, and cursor-heavy SPL stored procedures into modular Spark SQL, PySpark notebooks, and Databricks Workflows—preserving business logic without proprietary syntax bottlenecks.",
  },
  {
    id: 3,
    serial: "QUESTION 03",
    question: "Does Softree provide offshore engineering teams and white-label delivery for Teradata migration?",
    answer:
      "Yes. Softree provides dedicated offshore Databricks and data engineering squads based in India. We work directly with client data teams or act as a 100% white-label delivery partner for global consulting firms, Databricks partners, and system integrators—delivering a 60–70% cost advantage, round-the-clock sprint velocity, and strict NDA governance.",
  },
  {
    id: 4,
    serial: "QUESTION 04",
    question: "How do you replace Teradata TPT, FastLoad, MultiLoad, and FastExport utilities?",
    answer:
      "Because Teradata Parallel Transporter (TPT), FastLoad, and MultiLoad rely on Teradata's proprietary MPP engine, we modernize ingestion using cloud-native Databricks patterns. Initial bulk extracts land in cloud object storage and load rapidly via Databricks Auto Loader (cloudFiles) and COPY INTO, while incremental MultiLoad upserts are rewritten using ACID-compliant Delta Lake MERGE INTO pipelines orchestrated by Lakeflow Jobs.",
  },
  {
    id: 5,
    serial: "QUESTION 05",
    question: "How are Teradata SET tables, Primary Indexes, and behavioral differences handled?",
    answer:
      "Teradata constructs like Primary Indexes (PI), Join Indexes, and COLLECT STATISTICS have no direct meaning in Spark. Our engineers replace physical tuning with Delta Liquid Clustering, Z-Ordering, and Photon acceleration. We also explicitly handle Teradata SET vs. MULTISET deduplication, NOT CASESPECIFIC string comparisons, ZEROIFNULL, and date/time arithmetic to guarantee identical query behavior.",
  },
  {
    id: 6,
    serial: "QUESTION 06",
    question: "How do you guarantee 100% data parity and zero logic drift during cutover?",
    answer:
      "We run an automated dual-run reconciliation framework. Both the legacy Teradata warehouse and the target Databricks Lakehouse execute concurrently against identical production source feeds. Automated validation scripts verify row counts, column-level checksums, null distributions, and BI report totals, ensuring complete mathematical parity before decommissioning Teradata.",
  },
  {
    id: 7,
    serial: "QUESTION 07",
    question: "How is data security and governance migrated to Databricks Unity Catalog?",
    answer:
      "We map Teradata user roles, database-level permissions, and view-based security into Databricks Unity Catalog. Unity Catalog provides centralized fine-grained access control, row-level and column-level masking, automated end-to-end data lineage, and full audit logging across workspaces and cloud storage.",
  },
  {
    id: 8,
    serial: "QUESTION 08",
    question: "What happens to downstream BI dashboards like Power BI and Tableau after migration?",
    answer:
      "Downstream BI tools connect seamlessly to serverless Databricks SQL Warehouses powered by Photon. By replacing overloaded Teradata queues with elastic Databricks SQL compute and pre-aggregated Gold Delta tables, Power BI and Tableau dashboards experience faster query concurrency and zero appliance contention.",
  },
];
