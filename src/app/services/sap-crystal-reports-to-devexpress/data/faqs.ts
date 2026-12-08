export const faqs = [
  {
    id: 1,
    serial: "question 01",
    question: "What are SAP Crystal Reports to DevExpress Migration Services?",
    answer: "SAP Crystal Reports to DevExpress Migration Services help enterprises and ISVs replace legacy, deprecated SAP Crystal Reports (.rpt files) with modern DevExpress Reports (XtraReports / .repx). Softree provides complete migration execution—including .rpt file extraction, subreport restructuring, formula-to-C# / DevExpress expression translation, data access modernization, UI report viewer integration (WPF, WinForms, ASP.NET Core, Angular, React, Blazor), and automated pixel-perfect validation.",
  },
  {
    id: 2,
    serial: "question 02",
    question: "Why should organizations migrate from Crystal Reports to DevExpress Reports?",
    answer: "Crystal Reports suffers from discontinued innovation, high runtime license costs, fragile 32-bit/64-bit COM interoperability issues, and poor modern .NET (Core 6/8/9) web support. DevExpress Reports provides native .NET 8/9 support, royalty-free distribution, lightning-fast multi-threaded document generation, interactive web report viewers, integrated end-user report designers, and seamless export to PDF, Excel, and Word.",
  },
  {
    id: 3,
    serial: "question 03",
    question: "How do you handle Crystal Reports formulas, variables, and conditional formatting?",
    answer: "Our engineers analyze and convert Crystal Syntax and Basic Syntax, global variables, and running totals into native DevExpress Expressions, calculated fields, or custom C# / VB.NET report script handlers. Conditional formatting rules (font color changes, suppress blank sections, dynamic page breaks) are re-implemented cleanly using DevExpress Expression Bindings and Formatting Rules.",
  },
  {
    id: 4,
    serial: "question 04",
    question: "How are complex Crystal subreports and cross-tabs migrated into DevExpress?",
    answer: "We migrate Crystal subreports using DevExpress XRSubreport controls with master-detail parameter bindings, or refactor them into hierarchical detail report bands (DetailReportBand) to eliminate repetitive database roundtrips. Legacy cross-tabs and OLAP grids are re-authored using modern DevExpress XRPivotGrid or XRTable controls for superior performance and memory efficiency.",
  },
  {
    id: 5,
    serial: "question 05",
    question: "Can we convert stored procedures, ODBC connections, and datasets?",
    answer: "Yes. We migrate direct database connections (ODBC, OLE DB, JDBC) and legacy stored procedures to modern DevExpress SqlDataSource, Entity Framework Core (EF Core), or strongly-typed object datasets. We parameterize queries, optimize SQL execution plans, and enforce secure connection management.",
  },
  {
    id: 6,
    serial: "question 06",
    question: "Which client application frameworks are supported for DevExpress report viewers?",
    answer: "We integrate modernized DevExpress report viewers and web document viewers into any target application architecture: Windows desktop (WinForms, WPF), cross-platform web (ASP.NET Core, MVC, Blazor Server & WebAssembly), and modern SPA frontends (React, Angular, Vue) backed by ASP.NET Core reporting backends.",
  },
  {
    id: 7,
    serial: "question 07",
    question: "How do you validate that the migrated DevExpress report matches the Crystal original?",
    answer: "We execute an automated side-by-side reconciliation process. Using visual regression comparison tools and automated dataset diff scripts, we verify pixel-perfect layout alignment, page breaks, margins, subtotal calculations, rounding accuracy, and export outputs (PDF/Excel) until 100% variance-free sign-off is achieved.",
  },
  {
    id: 8,
    serial: "question 08",
    question: "Can you provide an embedded End-User Report Designer in our application?",
    answer: "Yes. DevExpress includes a powerful End-User Report Designer available for desktop (WinForms, WPF) and web (HTML5 / JS / Blazor). We configure role-based access, customized data schema restrictions, and brand-tailored toolbars so your business users can edit and create reports safely without engineering intervention.",
  },
];
