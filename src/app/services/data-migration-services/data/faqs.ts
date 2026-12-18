export interface MigrationFAQItem {
  id: number;
  serial: string;
  question: string;
  answer: string;
}

export const faqs: MigrationFAQItem[] = [
  {
    id: 1,
    serial: "question 01",
    question: "What are data migration services?",
    answer:
      "Data migration services encompass the planning, extraction, transformation, validation, and transfer of enterprise data, pipelines, databases, warehouses, and BI reporting assets from legacy or on-premises systems to modern cloud and analytics platforms. Softree Technology guides organizations through every phase so data remains accurate, accessible, and ready for analytics and AI workloads.",
  },
  {
    id: 2,
    serial: "question 02",
    question: "What types of data migration does Softree Technology provide?",
    answer:
      "Softree Technology delivers eight core enterprise data migration offerings: BI and analytics migration (such as Tableau, Cognos, SSRS, and SAP BusinessObjects to Power BI), data warehouse migration, database migration, ETL and data pipeline migration, cloud data platform migration, data lake and lakehouse migration, Microsoft Fabric migration, and Databricks migration.",
  },
  {
    id: 3,
    serial: "question 03",
    question: "Which platforms can Softree migrate data from and to?",
    answer:
      "We help organizations migrate from legacy platforms including SQL Server, Oracle, Teradata, IBM DataStage, Informatica, SSIS, Alteryx, Azure Synapse, Tableau, Cognos, SSRS, and SAP BusinessObjects to modern cloud and analytics ecosystems such as Microsoft Fabric, OneLake, Databricks, Power BI, Microsoft Azure, AWS, and Google Cloud.",
  },
  {
    id: 4,
    serial: "question 04",
    question: "How do you plan an enterprise data migration strategy?",
    answer:
      "Our enterprise data migration strategy begins with a thorough discovery and assessment of your existing data sources, workloads, dependencies, and business priorities. From there, Softree defines the target architecture, data mapping, migration pattern (such as phased or parallel-run cutover), validation criteria, and a structured roadmap aligned with your operational goals.",
  },
  {
    id: 5,
    serial: "question 05",
    question: "How do you maintain data quality during migration?",
    answer:
      "Softree embeds data profiling, schema standardization, transformation verification, and automated reconciliation checks throughout the migration lifecycle. We compare record counts, aggregates, and report calculations between source and target systems so your teams can trust the consistency and integrity of migrated data.",
  },
  {
    id: 6,
    serial: "question 06",
    question: "How do you minimize business disruption during a data migration?",
    answer:
      "To protect business continuity, Softree plans migrations in structured phases, prioritizes workloads by dependency, and uses parallel-run validation wherever needed. By testing pipelines, security roles, and BI reports in the target environment before decommissioning legacy systems, we help reduce operational disruption for business-critical teams.",
  },
  {
    id: 7,
    serial: "question 07",
    question: "How long does an enterprise data migration project take?",
    answer:
      "Timelines depend on the number of data sources, volume and complexity of legacy ETL logic, reporting dependencies, and target architecture requirements. Focused BI or single-workload migrations can often be completed in a few weeks, while multi-platform enterprise warehouse and lakehouse modernizations are delivered in structured multi-phase roadmaps scoped during discovery.",
  },
  {
    id: 8,
    serial: "question 08",
    question: "What support is available after migration?",
    answer:
      "Following cutover, Softree Technology provides post-migration hypercare, performance tuning, pipeline monitoring, documentation, and team enablement. Our offshore engineering teams can also support ongoing enhancements across Microsoft Fabric, Databricks, Power BI, and cloud data pipelines as your analytics and AI requirements grow.",
  },
];
