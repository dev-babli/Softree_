export interface FAQItem {
  id: number;
  serial: string;
  question: string;
  answer: string;
}

export const alteryxDatabricksFAQs: FAQItem[] = [
  {
    id: 1,
    serial: "question 01",
    question: "What is Alteryx to Databricks migration?",
    answer:
      "Alteryx to Databricks migration is the process of moving existing Alteryx workflows, data transformations, and analytics processes to the Databricks platform. It involves assessing existing workflows, converting Alteryx logic into Python, PySpark, or Databricks SQL, migrating data connections, and validating the migrated outputs. This helps organizations modernize data processing, improve scalability, and build a unified data engineering environment using Databricks.",
  },
  {
    id: 2,
    serial: "question 02",
    question: "What Alteryx to Databricks migration services does Softree offer?",
    answer:
      "Softree provides Alteryx to Databricks migration support covering workflow assessment, Alteryx tool and formula conversion, Python and PySpark development, data source migration, ETL pipeline modernization, Databricks implementation, data validation, and performance optimization. We help organizations transition existing Alteryx workflows into scalable Databricks solutions based on their data architecture and business requirements.",
  },
  {
    id: 3,
    serial: "question 03",
    question: "Can Alteryx workflows be converted to Databricks?",
    answer:
      "Yes. Alteryx workflows can be rebuilt in Databricks by translating their data preparation steps, transformation logic, formulas, and business rules into compatible technologies such as Python, PySpark, and Databricks SQL. The migration approach depends on the Alteryx tools, macros, custom components, and data connections used in each workflow. Some components may require redesign or manual redevelopment rather than direct conversion.",
  },
  {
    id: 4,
    serial: "question 04",
    question: "How do you migrate Alteryx workflows to PySpark and Databricks?",
    answer:
      "The migration process begins with reviewing Alteryx workflows, dependencies, data sources, tools, and transformation logic. The existing workflow steps are then mapped to equivalent Python, PySpark, or Databricks SQL operations. These transformations are implemented as Databricks notebooks or data pipelines, followed by testing and output reconciliation to verify that the migrated solution produces accurate results.",
  },
  {
    id: 5,
    serial: "question 05",
    question: "Will my existing Alteryx data sources and integrations work with Databricks?",
    answer:
      "Existing Alteryx data sources and integrations can be migrated or reconfigured to work with Databricks, depending on the source systems and connectivity requirements. These may include relational databases, cloud storage, enterprise applications, APIs, and data warehouses. The migration process involves establishing appropriate connections, configuring authentication, and validating data ingestion and transformation across the target Databricks environment.",
  },
  {
    id: 6,
    serial: "question 06",
    question: "How do you validate data accuracy after Alteryx to Databricks migration?",
    answer:
      "Data validation is an important part of Alteryx to Databricks migration. We compare source and target outputs, verify transformation logic, check record counts, validate calculated fields, and identify discrepancies across migrated workflows. Testing helps confirm that business rules and data processing results remain consistent after migration, while performance checks help assess the efficiency of the new Databricks implementation.",
  },
  {
    id: 7,
    serial: "question 07",
    question: "What are the benefits of migrating from Alteryx to Databricks?",
    answer:
      "Migrating from Alteryx to Databricks can help organizations build scalable data engineering workflows, process larger datasets, centralize data operations, and modernize analytics infrastructure. Databricks supports Python, PySpark, SQL, Delta Lake, and distributed data processing, allowing teams to develop reusable pipelines and integrate data engineering with advanced analytics and machine learning workloads. The actual benefits depend on the existing Alteryx environment and migration architecture.",
  },
  {
    id: 8,
    serial: "question 08",
    question: "How long does an Alteryx to Databricks migration take?",
    answer:
      "The migration timeline depends on the number of Alteryx workflows, workflow complexity, custom macros, data sources, transformation logic, dependencies, and testing requirements. Smaller migrations with straightforward workflows may take a few weeks, while larger environments involving complex workflows, multiple integrations, and extensive validation may require several months. Softree can define a migration scope, milestones, and delivery timeline after assessing the existing Alteryx environment.",
  },
];
