export interface AlteryxToMicrosoftFabricFAQItem {
  id: number;
  serial: string;
  question: string;
  answer: string;
}

export const alteryxToMicrosoftFabricFaqs: AlteryxToMicrosoftFabricFAQItem[] = [
  {
    id: 1,
    serial: "question 01",
    question: "What is involved in migrating from Alteryx to Microsoft Fabric?",
    answer:
      "Softree provides experienced Microsoft Fabric and data engineers who handle the full migration lifecycle—auditing your Alteryx Designer workflows, macros, analytic apps, and data connections, mapping transformation logic to Fabric Data Factory, Dataflows Gen2, or Fabric Notebooks, designing a unified OneLake Lakehouse and Warehouse architecture, validating output parity, and deploying governed pipelines into production.",
  },
  {
    id: 2,
    serial: "question 02",
    question: "Can existing Alteryx workflows be migrated to Microsoft Fabric?",
    answer:
      "Yes. While Alteryx workflows cannot all be automatically converted one-to-one, Softree's data engineers evaluate each workflow and re-architect it cleanly for Microsoft Fabric—mapping standard data preparation, joins, and orchestration to Dataflows Gen2 and Fabric Data Factory pipelines, and re-engineering complex multi-step, spatial, or custom logic using Fabric Notebooks and Apache Spark.",
  },
  {
    id: 3,
    serial: "question 03",
    question: "How are Alteryx macros handled during migration?",
    answer:
      "Softree's engineers inventory your standard, batch, and iterative macros during discovery to map their parameters, looping behavior, and dependencies. We then refactor reusable macro logic into parameterized Fabric Data Factory pipelines, shared Power Query functions in Dataflows Gen2, or modular PySpark functions inside Fabric Notebooks.",
  },
  {
    id: 4,
    serial: "question 04",
    question: "Can Alteryx transformation logic be recreated using Fabric Data Factory?",
    answer:
      "Yes. Our Microsoft Fabric engineers use Fabric Data Factory for pipeline orchestration, scheduling, and data movement across sources and OneLake, while implementing transformation steps through Dataflows Gen2 (for visual Power Query logic) or Fabric Notebooks with Apache Spark (for code-first or high-volume processing).",
  },
  {
    id: 5,
    serial: "question 05",
    question: "When should Dataflows Gen2 or Fabric Notebooks be used?",
    answer:
      "Softree's engineers select the right Fabric workload for each workflow: Dataflows Gen2 for analyst-friendly, low-code data preparation using Power Query (M) at small-to-medium data volumes, and Fabric Notebooks with Apache Spark (PySpark or Spark SQL) for large-scale datasets, complex procedural transformations, iterative logic, and AI-ready data engineering.",
  },
  {
    id: 6,
    serial: "question 06",
    question: "How is data quality maintained during migration?",
    answer:
      "Softree's migration engineers perform side-by-side data reconciliation comparing Alteryx workflow outputs against Microsoft Fabric Lakehouse and Warehouse tables—verifying row counts, schema types, null handling, aggregations, and business edge cases before User Acceptance Testing (UAT) and production cutover.",
  },
  {
    id: 7,
    serial: "question 07",
    question: "Does Softree provide dedicated Microsoft Fabric migration engineers and parallel-run support?",
    answer:
      "Yes. Softree provides dedicated offshore Microsoft Fabric, Spark, and Power BI engineers who work as an extension of your team. We also support running Alteryx and Microsoft Fabric in parallel during phased migration waves so your stakeholders can verify output parity and transition smoothly without disrupting daily operations.",
  },
  {
    id: 8,
    serial: "question 08",
    question: "How does Softree scope, price, and deliver an Alteryx to Microsoft Fabric migration?",
    answer:
      "Softree begins every engagement with a structured discovery assessment to inventory active workflows, macro and analytic app complexity, data sources, OneLake architecture needs, and validation effort. Based on that blueprint, we provide a clear phased roadmap, flexible engagement model (project-based or dedicated offshore engineers), and predictable budget.",
  },
];
