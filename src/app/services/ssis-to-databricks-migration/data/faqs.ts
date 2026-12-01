export interface FAQItem {
  id: number;
  serial: string;
  question: string;
  answer: string;
}

export const ssisDatabricksFAQs: FAQItem[] = [
  {
    id: 1,
    serial: "question 01",
    question: "What is SSIS to Databricks migration?",
    answer:
      "SSIS to Databricks migration is the process of moving existing SQL Server Integration Services (SSIS) packages, ETL workflows, data transformations, and integration processes to the Databricks platform. It involves assessing legacy SSIS packages, converting transformation logic into Python or PySpark, rebuilding data pipelines, and implementing modern data processing with Apache Spark and Delta Lake. Softree helps organizations plan and execute this transition while maintaining data accuracy and business logic.",
  },
  {
    id: 2,
    serial: "question 02",
    question: "Why should businesses migrate from SSIS to Databricks?",
    answer:
      "Migrating from SSIS to Databricks helps organizations modernize traditional ETL environments and support scalable data engineering workloads. Databricks provides distributed data processing through Apache Spark, flexible development with Python and PySpark, and lakehouse capabilities with Delta Lake. This transition can help simplify complex data workflows, improve processing flexibility, support large-scale data integration, and establish a stronger foundation for advanced analytics and AI workloads.",
  },
  {
    id: 3,
    serial: "question 03",
    question: "How does Softree handle SSIS package migration to Databricks?",
    answer:
      "Softree follows a structured SSIS package migration approach that begins with assessing existing packages, control flows, data flows, connections, dependencies, and transformation logic. We identify migration requirements, convert supported ETL operations into Python and PySpark, rebuild workflows as Databricks pipelines, and validate the migrated outputs. Our approach focuses on preserving essential business logic while modernizing the underlying data engineering architecture.",
  },
  {
    id: 4,
    serial: "question 04",
    question: "Can SSIS packages be converted to PySpark?",
    answer:
      "Yes. Many SSIS data flows and transformation operations can be reimplemented using Python and PySpark in Databricks. The conversion process involves analyzing SSIS components, understanding source-to-target mappings and business rules, and translating supported transformations into Spark-based data processing logic. Some SSIS components may require redesign or custom implementation depending on their functionality, dependencies, and integration requirements.",
  },
  {
    id: 5,
    serial: "question 05",
    question: "How do you validate data after migrating SSIS workflows to Databricks?",
    answer:
      "Data validation is an important part of SSIS to Databricks migration. Softree can compare source and target record counts, data values, transformation results, business rules, and data quality checks to identify inconsistencies. We also validate pipeline execution and output datasets to help ensure that migrated Databricks workflows produce results consistent with the original SSIS processes.",
  },
  {
    id: 6,
    serial: "question 06",
    question: "Can Softree migrate SSIS workflows to Databricks on Microsoft Azure?",
    answer:
      "Yes. SSIS workloads can be modernized on Azure Databricks by connecting cloud data sources, storage services, and enterprise databases to Databricks processing environments. The migration architecture can incorporate Azure Data Lake Storage, Azure SQL, Delta Lake, Databricks Workflows, and other relevant Azure services based on your existing infrastructure and target requirements.",
  },
  {
    id: 7,
    serial: "question 07",
    question: "How long does an SSIS to Databricks migration take?",
    answer:
      "The migration timeline depends on the number of SSIS packages, complexity of control flows and data flows, custom components, source systems, data volumes, and target architecture. A smaller migration with straightforward ETL workflows may take a few weeks, while complex environments involving hundreds of packages, multiple integrations, and extensive business logic may require several months. Softree assesses your existing SSIS environment and defines a migration roadmap with project-specific timelines and milestones.",
  },
  {
    id: 8,
    serial: "question 08",
    question: "Does Softree provide ongoing support after SSIS to Databricks migration?",
    answer:
      "Yes. Softree can support post-migration activities such as Databricks pipeline monitoring, performance optimization, workflow scheduling, data validation, troubleshooting, and ongoing enhancements. We help organizations improve Spark workloads, optimize data processing, manage pipeline execution, and adapt their Databricks environment as data volumes and business requirements evolve.",
  },
];
