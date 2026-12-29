export interface FAQItem {
  id: number;
  serial: string;
  question: string;
  answer: string;
}

export const etlFaqs: FAQItem[] = [
  {
    id: 1,
    serial: "01",
    question: "What is ETL process optimization?",
    answer:
      "ETL process optimization involves systematically improving Extract, Transform, and Load workflows to enhance processing speed, data quality, scalability, reliability, and overall operational efficiency. It addresses inefficiencies across source extraction, transformation logic, scheduling, and target loading so enterprise data reaches analytics platforms and business users faster with lower compute overhead.",
  },
  {
    id: 2,
    serial: "02",
    question: "What are the common ETL performance bottlenecks?",
    answer:
      "Common ETL bottlenecks include full-table extraction instead of incremental reads, slow or unindexed source queries, overly complex multi-step transformations, poor table partitioning, limited parallel processing, and inadequate monitoring or alerting. Over time, these issues compound as data volumes grow, causing delayed dashboards, missed SLAs, and rising cloud processing costs.",
  },
  {
    id: 3,
    serial: "03",
    question: "How can ETL pipelines be optimized?",
    answer:
      "ETL pipelines can be optimized using incremental loading, Change Data Capture (CDC) to transfer only modified records, SQL and Spark query tuning, thoughtful partitioning, parallel job execution, and efficient columnar storage formats such as Delta Parquet. Pairing these techniques with structured orchestration, automated data validation, and proactive monitoring ensures long-term performance and reliability.",
  },
  {
    id: 4,
    serial: "04",
    question: "What is the difference between ETL and ELT?",
    answer:
      "In traditional ETL, data is extracted from source systems and transformed on an intermediate processing engine before being loaded into the destination warehouse. In modern ELT, raw data is loaded directly into a scalable cloud destination—such as Microsoft Fabric, Azure Synapse, or Snowflake—where transformations run in place using the platform's elastic compute and parallel processing capabilities.",
  },
  {
    id: 5,
    serial: "05",
    question: "Can ETL processes be optimized using Microsoft Fabric?",
    answer:
      "Yes. Microsoft Fabric provides an integrated suite of Data Factory pipelines, Dataflows Gen2, OneLake unified storage, Lakehouse, Data Warehouse, and Apache Spark notebooks to build and optimize modern ETL/ELT workflows. Organizations can consolidate fragmented pipelines, reduce unnecessary data movement, and serve Power BI Direct Lake analytics from a single governed platform.",
  },
  {
    id: 6,
    serial: "06",
    question: "Can Softree optimize existing ETL pipelines?",
    answer:
      "Yes. Softree Technology can assess your existing ETL and ELT pipelines end to end, pinpoint performance bottlenecks, refactor slow transformation logic, implement incremental loading and CDC strategies, and strengthen orchestration and error handling. We also add monitoring and logging workflows so your data engineering team has clear visibility into execution health and resource usage.",
  },
  {
    id: 7,
    serial: "07",
    question: "Does Softree support AWS and Databricks ETL solutions?",
    answer:
      "Yes. Softree provides data engineering and ETL optimization services using appropriate cloud and distributed processing technologies—including Microsoft Azure, Microsoft Fabric, AWS Glue, Apache Spark, PySpark, Databricks, and Delta Lake—aligned with your project's technical architecture, target platform requirements, and governance standards.",
  },
  {
    id: 8,
    serial: "08",
    question: "Does Softree provide dedicated ETL developers?",
    answer:
      "Yes. Softree offers flexible engagement models including dedicated ETL and data engineering resources, part-time hourly engineering, and milestone-driven project-based delivery. Our India-based engineers integrate directly with your internal team or consulting practice to support pipeline development, optimization, modernization, and ongoing operational support.",
  },
];
