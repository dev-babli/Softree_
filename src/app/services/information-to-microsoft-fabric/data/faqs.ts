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
    question: "Why should enterprises migrate from Informatica PowerCenter to Microsoft Fabric?",
    answer:
      "Organizations migrate from Informatica PowerCenter or IDMC to Microsoft Fabric to eliminate unsustainable annual licensing and high IPU consumption costs, decommission rigid on-premises server infrastructure, and unify fragmented ETL pipelines into a serverless, open-format SaaS lakehouse. Microsoft Fabric combines OneLake, Data Factory pipelines, Spark compute, and Direct Lake Power BI into a single, predictable F-SKU capacity model—slashing total cost of ownership by up to 60% while accelerating business analytics.",
  },
  {
    id: 2,
    serial: "QUESTION 02",
    question: "How does Softree automate the extraction and conversion of Informatica workflows and mappings?",
    answer:
      "Softree uses automated XML metadata extraction parsers to deconstruct Informatica PowerCenter repositories (.xml exports), workflows, worklets, sessions, and mappings. We systematically map core transformations—including Source Qualifiers, Lookups, Routers, Expressions, Aggregators, and Joiners—into native Microsoft Fabric Data Factory pipelines, Dataflow Gen2, and Lakehouse PySpark scripts. This automated translation dramatically shortens migration timelines, eliminates human recoding errors, and preserves core transformation logic.",
  },
  {
    id: 3,
    serial: "QUESTION 03",
    question: "Does Softree offer offshore engineering teams and white-label delivery for Microsoft Fabric migration?",
    answer:
      "Yes. Softree delivers specialized offshore data engineering squads based in India, providing certified Microsoft Fabric architects, Spark developers, and legacy Informatica ETL specialists. We partner with global consulting firms, system integrators, and enterprise IT departments under both direct and 100% white-label arrangements. Clients benefit from a 60–70% cost advantage, accelerated sprint velocities across global time zones, and rigorous engineering governance.",
  },
  {
    id: 4,
    serial: "QUESTION 04",
    question: "How are complex Informatica features like Unconnected Lookups and Stored Procedures handled?",
    answer:
      "Complex transformations require seasoned engineering expertise. We refactor Unconnected Lookups into cached PySpark broadcast dictionaries or Fabric Warehouse scalar subqueries for superior performance. Stored procedures, user-defined functions (UDFs), and external pre/post-session scripts are modernized into Fabric Lakehouse Spark routines or native T-SQL stored procedures, with all sensitive credentials and connection strings secured via Azure Key Vault.",
  },
  {
    id: 5,
    serial: "QUESTION 05",
    question: "How do you ensure 100% data parity and zero logic discrepancies during migration?",
    answer:
      "We implement an automated dual-run validation framework. During the parallel testing phase, both the legacy Informatica environment and the target Microsoft Fabric pipelines execute concurrently against identical production source feeds. Automated reconciliation scripts compare row counts, column checksums, schema structures, edge-case null distributions, and financial balance figures, guaranteeing mathematical parity before cutover.",
  },
  {
    id: 6,
    serial: "QUESTION 06",
    question: "What happens to pmcmd command-line scripts, parameter files, and external schedulers (Control-M, Autosys)?",
    answer:
      "We modernize legacy pmcmd shell commands and parameter files into Microsoft Fabric REST API calls, workspace parameters, and Azure Key Vault secret references. For enterprises orchestrating via third-party enterprise schedulers such as Control-M, Autosys, or Stonebranch, we establish secure webhook and REST triggers that seamlessly invoke Fabric Data Factory pipelines without disrupting enterprise schedule hierarchies.",
  },
  {
    id: 7,
    serial: "QUESTION 07",
    question: "How does migrating to Microsoft Fabric improve downstream Power BI reporting?",
    answer:
      "In legacy architectures, Informatica extracts data into relational staging tables and data marts, requiring scheduled Power BI Import refreshes or sluggish DirectQuery connections. With Microsoft Fabric, data lands in OneLake in open Delta Parquet format. Power BI accesses these tables via Direct Lake mode, reading data directly into Analysis Services memory with zero refresh lag and sub-second query performance even over massive multi-terabyte datasets.",
  },
  {
    id: 8,
    serial: "QUESTION 08",
    question: "How is data governance and lineage mapped from Informatica EDC/Axon to Microsoft Fabric?",
    answer:
      "We transition metadata, business glossaries, and catalog classifications from Informatica Enterprise Data Catalog (EDC) and Axon into Microsoft Purview and Fabric workspace security models. Microsoft Purview provides end-to-end automated lineage tracking from source systems through Fabric pipelines and Lakehouse tables directly to Power BI reports, complete with granular Row-Level Security (RLS) and Column-Level Security (CLS).",
  },
];
