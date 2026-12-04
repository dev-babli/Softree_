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
    question: "Why are organizations migrating from Informatica PowerCenter to Talend?",
    answer:
      "Organizations migrate from Informatica PowerCenter or IDMC to Talend Data Fabric and Qlik Talend Cloud to eliminate expensive core-based licensing renewals, escape PowerCenter end-of-support timelines, and adopt open Java code generation. Talend's unified platform integrates ETL/ELT, Data Quality, and Git/Maven CI/CD pipelines—slashing Total Cost of Ownership (TCO) by up to 60%.",
  },
  {
    id: 2,
    serial: "QUESTION 02",
    question: "How does Softree convert Informatica XML mappings into Talend tMap and Studio jobs?",
    answer:
      "Softree uses automated PowerCenter XML metadata parsers alongside senior offshore Talend engineers. We extract workflows, worklets, sessions, and mappings (.xml exports) and systematically map Informatica transformations—including Source Qualifiers, Lookups, Routers, Expressions, and Aggregators—into modular Talend tMap, tFilterRow, tAggregateRow, and Java-compiled Studio jobs.",
  },
  {
    id: 3,
    serial: "QUESTION 03",
    question: "Does Softree provide offshore engineering teams and white-label delivery for Informatica to Talend?",
    answer:
      "Yes. Softree provides dedicated offshore Talend and Informatica ETL squads based in India. We work directly with client data teams or act as a 100% white-label delivery partner for global consulting firms, Qlik Talend partners, and system integrators—delivering a 60–70% cost advantage, faster sprint velocity, and strict NDA governance.",
  },
  {
    id: 4,
    serial: "QUESTION 04",
    question: "How are Informatica custom transformations, stored procedures, and pmcmd scripts handled?",
    answer:
      "Complex Informatica custom transformations, workflow variables, and stored procedures cannot be blindly auto-converted. Our offshore engineers refactor custom logic into clean Talend Java routines, tDBSP components, or cloud-native pushdown SQL, while replacing pmcmd shell scripts and parameter files with Talend Management Console (TMC) context groups and REST APIs.",
  },
  {
    id: 5,
    serial: "QUESTION 05",
    question: "How does Talend support CI/CD and DevOps compared to legacy Informatica?",
    answer:
      "Unlike Informatica's proprietary repository locking, Talend Studio compiles jobs into standard Java code with native Git, Maven, and Jenkins/Azure DevOps integration. Softree configures automated CI/CD pipelines, environment context promotion, and unit testing so your team can deploy Talend Cloud jobs reliably without manual XML exports.",
  },
  {
    id: 6,
    serial: "QUESTION 06",
    question: "How do you ensure 100% data parity and zero logic drift during migration?",
    answer:
      "We execute a structured parallel dual-run validation framework. Both legacy Informatica workflows and new Talend jobs run concurrently against identical production source feeds. Automated QA scripts compare row counts, column checksums, null handling, special characters, and SLA runtimes before decommissioning PowerCenter servers.",
  },
  {
    id: 7,
    serial: "QUESTION 07",
    question: "What happens to Informatica Data Quality (IDQ) rules and data stewardship?",
    answer:
      "Informatica Data Quality (IDQ) rules, profiling, and cleansing logic are migrated into Talend Data Quality, Talend Data Stewardship, and Trust Score pipelines—keeping data validation embedded directly inside your Talend Data Fabric jobs.",
  },
  {
    id: 8,
    serial: "QUESTION 08",
    question: "Do you audit and retire unused Informatica workflows before migrating?",
    answer:
      "Yes. Before writing any Talend code, our offshore team audits your PowerCenter repository metadata and execution logs. Typically 30% to 40% of legacy workflows are obsolete or redundant—we help you retire dead pipelines first so you only migrate active, business-critical workloads.",
  },
];
