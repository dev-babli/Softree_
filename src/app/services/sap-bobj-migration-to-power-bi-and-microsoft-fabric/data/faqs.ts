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
    question: "Why are enterprises migrating from SAP BusinessObjects to Microsoft Power BI & Microsoft Fabric?",
    answer:
      "Organizations are migrating away from SAP BusinessObjects (BOBJ / BI 4.3) due to escalating on-premises maintenance contracts, impending end-of-support deadlines, and the operational complexity of legacy CMS server architectures. Migrating to Microsoft Power BI and Microsoft Fabric unifies reporting, self-service dashboards, and cloud lakehouses into a single, predictable F-SKU capacity model—slashing total cost of ownership by up to 65% while providing modern Direct Lake query speeds and AI-driven Copilot analytics.",
  },
  {
    id: 2,
    serial: "QUESTION 02",
    question: "How does Softree convert legacy SAP Universes (.unv and .unx) into Power BI Semantic Models?",
    answer:
      "Softree extracts universe metadata, SQL connection definitions, joins, derived tables, contexts, and hierarchies from legacy .unv and .unx universes. We convert these business semantic layers into clean, high-performance Power BI Tabular Semantic Models and Fabric Lakehouse schemas. Business calculations, filters, and aggregate dimensions are translated into optimized DAX measures and calculation groups, preserving established business definitions with zero calculation drift.",
  },
  {
    id: 3,
    serial: "QUESTION 03",
    question: "What is the migration path for SAP Web Intelligence (Webi) and Crystal Reports?",
    answer:
      "We adopt a workload-specific modernization path. Interactive analytical Web Intelligence (Webi) documents are modernized into high-performance Power BI Desktop report files (.pbix) featuring interactive cross-filtering, slicers, and executive visual layouts. Complex operational, multipage, and pixel-perfect Crystal Reports are converted to Power BI Paginated Reports (.rdl) utilizing Power BI Report Builder with sub-second PDF bursting and print formatting.",
  },
  {
    id: 4,
    serial: "QUESTION 04",
    question: "Does Softree offer dedicated offshore engineering teams and white-label delivery for SAP BOBJ migration?",
    answer:
      "Yes. Softree provides dedicated offshore BI and data engineering squads based in India, composed of certified Microsoft Power BI / Fabric architects with 10+ years of deep SAP BusinessObjects background. We work directly with enterprise IT teams or act as a 100% white-label delivery partner for global consulting firms and Microsoft system integrators, delivering a 60–70% cost advantage, round-the-clock sprint cycles, and structured project governance.",
  },
  {
    id: 5,
    serial: "QUESTION 05",
    question: "How are complex Webi formulas, calculation contexts, and merged dimensions handled?",
    answer:
      "Web Intelligence calculation contexts (such as In Block, In Body, In Report) and complex multivariable formulas require rigorous engineering translation. Our specialists refactor Webi contexts into DAX evaluation context modifiers like CALCULATE, ALLEXCEPT, and KEEPFILTERS. Merged dimension queries across disparate database systems are consolidated using Power Query (M) or Microsoft Fabric OneLake Lakehouse Spark tables, eliminating client-side memory bottlenecks.",
  },
  {
    id: 6,
    serial: "QUESTION 06",
    question: "How is security migrated from SAP BOBJ Central Management Console (CMC) to Microsoft Fabric?",
    answer:
      "We map CMC user accounts, user groups, and folder access permissions directly to Microsoft Entra ID (Azure AD) security groups and Power BI Workspace roles. Data-level security profiles and row-level restrictions defined in the Universe or CMC are seamlessly translated into Power BI Row-Level Security (RLS) and Object-Level Security (OLS), ensuring compliance with enterprise zero-trust, SOC 2, and HIPAA standards.",
  },
  {
    id: 7,
    serial: "QUESTION 07",
    question: "What happens to automated report publications, email schedules, and file share distributions?",
    answer:
      "Legacy SAP BOBJ Publication engines and CMC schedule batches are modernized into native Power BI automated subscriptions, Power Automate cloud flows, and Fabric Data Factory pipeline triggers. Reports can be automatically generated, sliced per recipient via dynamic bursting, and delivered securely to email inboxes, Microsoft Teams channels, SharePoint Online document libraries, or Azure Blob Storage.",
  },
  {
    id: 8,
    serial: "QUESTION 08",
    question: "How do you guarantee 100% data parity and mathematical accuracy between BOBJ and Power BI?",
    answer:
      "We execute an automated dual-run validation framework across every migrated report and semantic model. By running legacy SAP BOBJ Webi reports and new Power BI datasets against identical source cutoffs, automated scripts compare cell-by-cell numerical values, aggregations, currency precision, null behavior, and edge-case date filtering, achieving complete mathematical reconciliation prior to decommissioning legacy BOBJ servers.",
  },
];
