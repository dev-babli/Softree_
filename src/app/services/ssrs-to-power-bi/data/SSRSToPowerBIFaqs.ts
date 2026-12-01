export interface SSRSToPowerBIFAQItem {
  id: number;
  serial: string;
  question: string;
  answer: string;
}

export const ssrsToPowerBIFaqs: SSRSToPowerBIFAQItem[] = [
  {
    id: 1,
    serial: "question 01",
    question: "How does Softree approach SSRS to Power BI migration?",
    answer:
      "Softree follows a structured, four-stage migration lifecycle tailored to SQL Server Reporting Services (SSRS). We begin by extracting and inventorying your existing RDL files, shared datasets, data sources, parameters, and subscriptions to classify report complexity and retire unused assets. Next, we separate reports suited for interactive Power BI exploration from those requiring Power BI Paginated Reports, consolidate SQL queries into star-schema Power BI semantic models, convert VB.NET expressions into Power Query M and DAX, and validate every output side-by-side before cutover.",
  },
  {
    id: 2,
    serial: "question 02",
    question: "Can Softree migrate existing SSRS RDL reports into Power BI and Paginated Reports?",
    answer:
      "Yes. Because SSRS RDL files cannot simply be converted automatically into equivalent interactive Power BI (.pbix) files, Softree routes each report through the right target architecture. Reports that benefit from dynamic filtering, slicing, drill-through, and visual exploration are rebuilt as interactive Power BI dashboards backed by a governed semantic model. Structured, print-ready, multi-page operational or regulatory reports—such as invoices, financial statements, and detailed tabular exports—are modernized as Power BI Paginated Reports (.rdl) in Power BI Report Builder with any necessary compatibility adjustments.",
  },
  {
    id: 3,
    serial: "question 03",
    question: "How does Softree convert SSRS VB.NET expressions, parameters, and custom code?",
    answer:
      "SSRS VB.NET expressions and custom code blocks do not execute natively inside interactive Power BI (.pbix) reports. Softree's Power BI engineers audit every expression, conditional formatting rule, and parameter dependency to implement each calculation in the right layer—using Power Query M for data shaping, cleansing, and row-level transformations, and DAX for dynamic aggregations, time intelligence, and KPIs, since DAX and Power Query M serve distinct purposes and are not interchangeable. Cascading and multi-value parameters are mapped to interactive slicers in Power BI or retained cleanly in Paginated Reports.",
  },
  {
    id: 4,
    serial: "question 04",
    question: "How does Softree modernize SSRS shared datasets and SQL Server data sources?",
    answer:
      "Legacy SSRS environments often accumulate overlapping embedded SQL queries, stored procedures, and shared datasets that cannot be reused directly inside Power BI Service in the same way as on-premises SSRS. Softree consolidates redundant queries and shared datasets into governed, reusable Power BI semantic models designed with star-schema best practices for VertiPaq performance, while configuring scheduled import refresh, DirectQuery, or On-Premises Data Gateway connectivity to SQL Server and Azure data sources.",
  },
  {
    id: 5,
    serial: "question 05",
    question: "How does Softree handle SSRS subscriptions, bursting, and scheduled delivery?",
    answer:
      "Rather than copying legacy schedules one-to-one, Softree reviews existing SSRS standard and data-driven subscriptions individually to retire obsolete deliveries and modernize active distribution workflows. We map recurring reporting needs to Power BI email subscriptions, dynamic per-recipient subscriptions, or automated Power Automate workflows when conditional bursting, custom export formats, or SharePoint and Microsoft Teams delivery are required.",
  },
  {
    id: 6,
    serial: "question 06",
    question: "How does Softree maintain SSRS permissions, Row-Level Security, and data accuracy?",
    answer:
      "Softree maps existing SSRS folder permissions, browser and content manager roles, and user-filtered queries to Microsoft Entra ID, Power BI workspace roles, app audiences, and dynamic Row-Level Security (RLS) or Object-Level Security (OLS). Every migrated report then undergoes thorough side-by-side reconciliation against source SSRS outputs—verifying row counts, measure totals, parameter behavior, and page formatting—followed by performance tuning and User Acceptance Testing (UAT).",
  },
  {
    id: 7,
    serial: "question 07",
    question: "Does Softree provide dedicated Power BI migration engineers and parallel-run support?",
    answer:
      "Yes. Softree provides dedicated offshore Power BI and Microsoft BI engineers who integrate directly with your internal data and IT teams as an extension of your organization. We also support running SQL Server Reporting Services and Microsoft Power BI in parallel during phased migration waves, enabling business departments to reconcile numbers, complete UAT, and transition smoothly without disrupting daily operational reporting.",
  },
  {
    id: 8,
    serial: "question 08",
    question: "How long does an SSRS to Power BI migration take, and what factors influence cost?",
    answer:
      "Timelines and costs depend on the number of active RDL reports in scope, SQL and VB.NET expression complexity, the mix of interactive Power BI redesigns versus Power BI Paginated Reports, semantic model consolidation needs, subscription and Row-Level Security requirements, and validation effort. Softree begins every engagement with a structured RDL inventory and complexity assessment to retire unused reports, lock in a clear scope, and establish a predictable phased timeline and budget.",
  },
];
