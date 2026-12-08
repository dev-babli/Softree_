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
    question: "Why are organizations migrating from Qlik Sense to Microsoft Power BI?",
    answer:
      "Organizations migrate from Qlik Sense to Power BI to consolidate BI licensing onto existing Microsoft 365 and Fabric agreements, eliminate standalone Qlik capacity and NPrinting add-on costs, and gain native integration with Microsoft Teams, Excel, SharePoint, and Copilot AI. Moving to Power BI's VertiPaq semantic models and Fabric Direct Lake reduces Total Cost of Ownership (TCO) by up to 60%.",
  },
  {
    id: 2,
    serial: "QUESTION 02",
    question: "How does Softree translate Qlik Set Analysis and Aggr() expressions into Power BI DAX?",
    answer:
      "Because Qlik's Associative Engine evaluates expressions differently from Power BI's relational VertiPaq engine, there is no one-click automated converter. Softree's offshore BI specialists systematically refactor Qlik Set Analysis modifiers (including nested P() and E() operators) into clean DAX CALCULATE, TREATAS, and EXCEPT patterns, while translating Aggr() functions into optimized SUMMARIZE and ADDCOLUMNS virtual tables.",
  },
  {
    id: 3,
    serial: "QUESTION 03",
    question: "Does Softree provide offshore engineering teams and white-label delivery for Qlik migration?",
    answer:
      "Yes. Softree provides dedicated offshore Power BI and Microsoft Fabric squads based in India, staffed with engineers experienced in both Qlik Sense/QlikView and DAX modeling. We work directly with client analytics teams or act as a 100% white-label delivery partner for global consulting firms, Microsoft Partners, and system integrators—delivering a 60–70% cost advantage and strict NDA governance.",
  },
  {
    id: 4,
    serial: "QUESTION 04",
    question: "How do you migrate Qlik Load Scripts, ApplyMap(), and QVD files?",
    answer:
      "Qlik Load Scripts (.qvs) and QVD layers are modernized into structured Power Query (M) transformations, Power BI Dataflows, or upstream Microsoft Fabric OneLake Delta tables. ApplyMap() lookups are converted into optimized SQL joins or Power Query merges, while incremental QVD loads are replaced with Power BI incremental refresh or Fabric Data Pipelines.",
  },
  {
    id: 5,
    serial: "QUESTION 05",
    question: "How is Qlik's Associative Data Model re-architected into a Power BI Star Schema?",
    answer:
      "Qlik's associative engine allows wide, multi-fact, or circular table structures that cause ambiguity or slow performance in Power BI. Our architects redesign your Qlik data model into clean dimensional Star Schemas (fact and dimension tables with explicit single-direction relationships), ensuring sub-second VertiPaq query speed and accurate DAX totals.",
  },
  {
    id: 6,
    serial: "QUESTION 06",
    question: "How are Qlik Section Access and NPrinting reports handled in Power BI?",
    answer:
      "Qlik Section Access inline security tables are migrated into dynamic Power BI Row-Level Security (RLS) using USERPRINCIPALNAME() tied to Microsoft Entra ID groups, plus Object-Level Security (OLS) via Tabular Editor where needed. Legacy Qlik NPrinting scheduled distributions are replaced with Power BI Paginated Reports (.rdl), automated email subscriptions, and Power Automate bursting.",
  },
  {
    id: 7,
    serial: "QUESTION 07",
    question: "How do you ensure 100% calculation parity between Qlik Sense and Power BI?",
    answer:
      "We run a structured side-by-side dual-run validation phase. Every migrated KPI, Set Analysis measure, filter context, and visual total is reconciled against the live Qlik Sense application across historical date ranges and edge-case selections, guaranteeing zero numerical variance before retiring Qlik servers.",
  },
  {
    id: 8,
    serial: "QUESTION 08",
    question: "Can you also migrate legacy QlikView (.qvw) apps alongside Qlik Sense?",
    answer:
      "Yes. Whether your environment runs Qlik Sense, QlikView (.qvw), or a hybrid of both, our offshore migration framework inventories all dashboards, QVD dependencies, and usage telemetry—retiring unused apps and rebuilding active workloads into governed Power BI workspaces.",
  },
];
