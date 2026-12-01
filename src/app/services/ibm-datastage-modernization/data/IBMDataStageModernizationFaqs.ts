export interface IBMDataStageModernizationFAQItem {
  id: number;
  serial: string;
  question: string;
  answer: string;
}

export const ibmDataStageModernizationFaqs: IBMDataStageModernizationFAQItem[] = [
  {
    id: 1,
    serial: "question 01",
    question: "How does Softree approach IBM DataStage modernization?",
    answer:
      "Softree follows a structured five-step modernization framework—Assess, Convert, Validate, Migrate, and Optimize—designed to transition legacy IBM DataStage environments with minimal operational disruption. During assessment, our engineers inventory existing DataStage jobs, stages, job sequences, parameter sets, and upstream/downstream dependencies to separate active workloads from redundant pipelines. In the conversion phase, we map transformation logic into modern cloud-native patterns such as Microsoft Fabric Data Pipelines, Fabric Notebooks, or an intermediate open integration layer like Talend. Every modernized workflow then undergoes rigorous source-to-target data parity validation before being migrated in controlled, business-prioritized phases and tuned for cloud performance, cost efficiency, and governance.",
  },
  {
    id: 2,
    serial: "question 02",
    question: "Can Softree migrate IBM DataStage workloads to Microsoft Fabric?",
    answer:
      "Yes. Softree specializes in DataStage to Microsoft Fabric modernization, transforming server-bound ETL workflows into a unified, cloud-native lakehouse architecture. We map DataStage orchestration sequences and control flows to Fabric Data Pipelines, while complex row-level transformations, lookups, joins, and aggregations are re-engineered in Fabric Notebooks using PySpark and SQL. Target datasets are organized cleanly within OneLake using medallion or domain-aligned layers, enabling governed Direct Lake access for Power BI reporting and preparing enterprise data for advanced analytics and future AI initiatives.",
  },
  {
    id: 3,
    serial: "question 03",
    question: "What happens to existing DataStage jobs, sequences, and transformation rules?",
    answer:
      "Before any code is rewritten, Softree performs a thorough discovery of your DataStage repository—cataloging parallel and server jobs, shared containers, job sequences, stage types (such as Transformer, Lookup, Join, Aggregator, and Sort stages), and environment parameters. Obsolete or duplicate jobs are flagged for retirement so you do not carry legacy technical debt into the cloud. For active workloads, our engineers document the exact business rules, conditional branching, error-handling logic, and scheduling dependencies, then re-implement them cleanly in the target platform while preserving every business requirement.",
  },
  {
    id: 4,
    serial: "question 04",
    question: "How does Softree validate data parity during IBM DataStage migration?",
    answer:
      "Data parity validation is a core gate in Softree's migration process before any production cutover. We run modernized pipelines against the same historical or representative source datasets processed by your legacy IBM DataStage jobs and compare the target outputs side-by-side. Our validation checks cover record counts, schema and data-type alignment, null-handling behavior, aggregate totals, key-level row comparisons, and edge-case business rules. Any discrepancies are traced back to the exact stage or transformation logic and resolved prior to UAT and go-live.",
  },
  {
    id: 5,
    serial: "question 05",
    question: "Does Softree support phased modernization or an intermediate open integration layer?",
    answer:
      "Yes. Softree structures IBM DataStage modernization into manageable, business-prioritized waves—grouped by subject area, source system, or downstream reporting dependency—so critical operations continue uninterrupted. For organizations seeking to reduce dependence on IBM licensing before completing a full cloud platform transition, we also support an optional two-phase strategy: first migrating DataStage job logic to an open integration layer such as Talend, and then transitioning those modernized pipelines into Microsoft Fabric or your chosen cloud data platform according to business readiness.",
  },
  {
    id: 6,
    serial: "question 06",
    question: "Which target platforms can Softree modernize IBM DataStage into?",
    answer:
      "While Microsoft Fabric—combining Fabric Data Pipelines, Fabric Notebooks, OneLake, and Power BI—is a primary modernization target, Softree adapts the target architecture to fit your broader cloud strategy. Depending on your enterprise data stack, we can modernize IBM DataStage ETL jobs and sequences into Azure Data Factory, Databricks, Snowflake, or Talend, while establishing consistent data governance, lineage tracking, CI/CD deployment workflows, and Microsoft Entra ID security across the target environment.",
  },
  {
    id: 7,
    serial: "question 07",
    question: "Does Softree provide dedicated offshore DataStage modernization engineers and parallel-run support?",
    answer:
      "Yes. Softree provides experienced, pre-vetted offshore data engineering teams who work as a seamless extension of your internal IT and analytics organization—under direct engagement or white-label delivery models. Throughout the migration, we support running legacy IBM DataStage jobs and modernized cloud pipelines in parallel across controlled waves. This allows your data governance and business teams to verify output parity, monitor SLA performance, and complete stakeholder sign-off before retiring legacy DataStage servers.",
  },
  {
    id: 8,
    serial: "question 08",
    question: "How long does an IBM DataStage modernization project take, and what affects cost?",
    answer:
      "Project timelines and investment depend on several technical and operational factors: the total number of active DataStage jobs and job sequences in scope, the complexity of stage-level transformations and custom routines, source and target system diversity, data volume and SLA requirements, whether a two-phase transition via an intermediate layer like Talend is included, and the depth of data parity testing required. Softree begins every engagement with a structured environment assessment to define a clear scope, realistic phased schedule, and predictable budget.",
  },
];
