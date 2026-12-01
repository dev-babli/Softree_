export interface CognosToPowerBIFAQItem {
  id: number;
  serial: string;
  question: string;
  answer: string;
}

export const cognosToPowerBIFaqs: CognosToPowerBIFAQItem[] = [
  {
    id: 1,
    serial: "question 01",
    question: "How does Softree approach Cognos to Power BI migration?",
    answer:
      "Softree follows a structured migration lifecycle: auditing your IBM Cognos Content Store, rationalizing active vs. unused reports, converting Framework Manager models into star-schema Power BI semantic models, translating calculations into Power Query and DAX, rebuilding dashboards and paginated reports, validating data and Row-Level Security (RLS), and deploying in controlled waves.",
  },
  {
    id: 2,
    serial: "question 02",
    question: "Can Softree migrate existing IBM Cognos reports and paginated outputs?",
    answer:
      "Yes. Softree rebuilds interactive Cognos Analytics dashboards and Query Studio views as modern Power BI reports, while pixel-perfect operational or regulatory outputs from Cognos Report Studio are migrated to Power BI Paginated Reports (.rdl). Unused or redundant reports are retired during discovery.",
  },
  {
    id: 3,
    serial: "question 03",
    question: "How does Softree handle Framework Manager models and Transformer cubes?",
    answer:
      "Softree assesses your Framework Manager packages, relational joins, business hierarchies, and Transformer PowerCubes, then redesigns them into governed Power BI semantic models using star-schema best practices optimized for Power BI's VertiPaq engine.",
  },
  {
    id: 4,
    serial: "question 04",
    question: "Can Softree convert Cognos calculations and expressions into DAX?",
    answer:
      "Yes. Our Power BI engineers translate Cognos expressions, summary filters, dimensional calculations, and prompt parameters into modular DAX measures, Power Query (M) transformations, and dynamic slicers—verifying every calculation against historical Cognos outputs.",
  },
  {
    id: 5,
    serial: "question 05",
    question: "How does Softree maintain row-level security and governance?",
    answer:
      "Softree maps Cognos user groups, namespace permissions, and data-level filters to Microsoft Entra ID, Power BI workspace roles, and dynamic Row-Level Security (RLS) or Object-Level Security (OLS), testing every role before production cutover.",
  },
  {
    id: 6,
    serial: "question 06",
    question: "How does Softree validate migrated Power BI reports against Cognos?",
    answer:
      "Every migrated report undergoes side-by-side reconciliation against IBM Cognos to verify row counts, aggregations, measure totals, and filter behavior, followed by performance tuning and User Acceptance Testing (UAT) with your business stakeholders.",
  },
  {
    id: 7,
    serial: "question 07",
    question: "Does Softree provide dedicated offshore Power BI migration engineers and parallel-run support?",
    answer:
      "Yes. Softree provides dedicated offshore Power BI engineers who work as an extension of your team. We also support running IBM Cognos and Microsoft Power BI in parallel during phased migration waves so departments can validate accuracy and transition smoothly without disrupting daily reporting.",
  },
  {
    id: 8,
    serial: "question 08",
    question: "How long does a Cognos to Power BI migration take, and what affects cost?",
    answer:
      "Timelines and costs depend on the number of active reports in scope, Framework Manager and SQL complexity, Paginated Report (.rdl) requirements, data transformation needs, security rules, and validation effort. Softree begins with a discovery assessment to establish a clear scope, phased timeline, and predictable budget.",
  },
];
