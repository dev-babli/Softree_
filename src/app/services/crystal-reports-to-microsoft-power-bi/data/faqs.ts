export const faqs = [
  {
    id: 1,
    serial: "question 01",
    question: "What are Crystal Reports to Microsoft Power BI Migration Services?",
    answer: "Crystal Reports to Microsoft Power BI Migration Services help organizations transition from legacy SAP Crystal Reports (.rpt files) and SAP BusinessObjects architectures to modern, cloud-native Microsoft Power BI and Fabric ecosystems. Softree manages the end-to-end migration lifecycle—including .rpt formula audit, subreport decomposition, SQL query and stored procedure extraction, Power Query M modeling, DAX measure creation, interactive dashboard redesign, automated Paginated Reports (.rdl) conversion, and Row-Level Security (RLS) implementation.",
  },
  {
    id: 2,
    serial: "question 02",
    question: "How do you convert complex Crystal Reports formulas to Power BI?",
    answer: "Our engineers analyze existing Crystal Reports formula syntax—including Crystal Syntax and Basic Syntax, global variables, running totals, and conditional formatting. We refactor these into high-performance Power BI DAX (Data Analysis Expressions) for interactive reporting or native expression functions within Power BI Report Builder for paginated operational reports, ensuring mathematical fidelity and eliminating legacy execution bottlenecks.",
  },
  {
    id: 3,
    serial: "question 03",
    question: "How are Crystal Reports subreports and complex grouping handled in Power BI?",
    answer: "Crystal subreports often trigger repetitive database queries ('N+1 query problem') that degrade performance. In Power BI, we handle them via two primary pathways: for analytical reporting, we model related tables within a high-speed Power BI Star Schema semantic model with one-to-many relationships; for pixel-perfect operational printouts (invoices, compliance statements), we leverage Power BI Paginated Reports (.rdl) with optimized subreport parameters and cached dataset connections.",
  },
  {
    id: 4,
    serial: "question 04",
    question: "What happens to stored procedures, ODBC connections, and custom SQL queries?",
    answer: "Legacy Crystal Reports frequently rely on disparate ODBC/OLE DB strings, embedded SQL commands, and complex stored procedures. We extract, catalog, and optimize these underlying queries. Where appropriate, we transition stored procedures into robust data warehouse views or Microsoft Fabric OneLake / Azure Synapse lakehouse tables, or ingest them through parameterized Power Query M scripts with scheduled incremental refreshes and Enterprise Gateway security.",
  },
  {
    id: 5,
    serial: "question 05",
    question: "Can we preserve pixel-perfect printing and automated scheduled export to PDF/Excel?",
    answer: "Yes. Using Power BI Paginated Reports (built via Power BI Report Builder and hosted on Power BI Pro or Premium/Fabric capacity), we preserve exact header, footer, page break, barcode, invoice layout, and multi-page formatting. Automated bursting and subscription schedules to PDF, Excel, CSV, and secure email inboxes replicate and enhance legacy Crystal Server / SAP BO distribution schedules.",
  },
  {
    id: 6,
    serial: "question 06",
    question: "How do you validate report output and ensure zero data discrepancy?",
    answer: "We employ an automated parallel validation methodology. Using automated data-diff scripts and side-by-side reconciliation, we compare record counts, subtotal aggregations, rounding logic, and boundary conditions between legacy Crystal output and modernized Power BI datasets across historical fiscal periods until 100% variance-free sign-off is achieved.",
  },
  {
    id: 7,
    serial: "question 07",
    question: "How are legacy user security, database credentials, and row-level access managed?",
    answer: "We replace embedded Crystal database passwords and static security profiles with Microsoft Entra ID (formerly Azure AD) Single Sign-On (SSO), dynamic Row-Level Security (RLS), and Object-Level Security (OLS). Users only see the exact organizational, departmental, or regional data slices permitted by their unified corporate Microsoft 365 identity.",
  },
  {
    id: 8,
    serial: "question 08",
    question: "How long does a Crystal Reports to Power BI migration typically take?",
    answer: "Timelines depend on the volume of .rpt files, complexity tier (Simple, Medium, Complex with subreports/running totals), and data source consolidation requirements. A typical catalog of 30 to 100 reports is delivered in structured migration waves over 6 to 12 weeks, beginning with an initial 1-week environment audit and Proof-of-Concept (PoC).",
  },
];
