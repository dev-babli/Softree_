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
    question: "Why are organizations migrating from UiPath to Microsoft Power Automate?",
    answer:
      "Organizations migrate from UiPath to Microsoft Power Automate and Power Automate Desktop (PAD) to eliminate escalating per-bot and Orchestrator licensing fees, consolidate automation within their existing Microsoft 365, Azure, and Dynamics 365 stack, and reduce VDI infrastructure overhead. By replacing brittle UI screen-scraping with API-first cloud connectors and native Copilot AI, teams cut RPA Total Cost of Ownership (TCO) by up to 60%.",
  },
  {
    id: 2,
    serial: "QUESTION 02",
    question: "How does Softree convert UiPath .xaml workflows and REFramework bots to Power Automate?",
    answer:
      "Because there is no native one-click converter between UiPath .xaml files and Power Automate JSON/PAD definitions, Softree uses automated .xaml dependency analyzers alongside senior RPA architects. We decompose REFramework state machines (Init, Get Transaction, Process, End) into modular Power Automate Cloud Flows, Dataverse exception queues, and streamlined Power Automate Desktop subflows—preserving business logic while eliminating unnecessary UI steps.",
  },
  {
    id: 3,
    serial: "QUESTION 03",
    question: "Does Softree provide offshore engineering teams and white-label delivery for UiPath migration?",
    answer:
      "Yes. Softree provides dedicated offshore Microsoft Power Platform and RPA migration squads based in India. We work directly with client Automation Centers of Excellence (CoEs) or act as a 100% white-label engineering partner for global consulting firms, Microsoft Partners, and system integrators—delivering a 60–70% cost advantage, faster sprint turnaround, and strict NDA governance.",
  },
  {
    id: 4,
    serial: "QUESTION 04",
    question: "How do you handle embedded VB.NET, C#, and LINQ code inside UiPath workflows?",
    answer:
      "Complex UiPath bots frequently embed inline VB.NET, C# Invoke Code blocks, and complex LINQ queries. Our offshore engineers refactor custom scripts into native Power Fx expressions, Power Automate cloud expressions, JavaScript actions in PAD, or scalable Azure Functions—ensuring clean, maintainable, and cloud-native execution without third-party NuGet package dependencies.",
  },
  {
    id: 5,
    serial: "QUESTION 05",
    question: "How are UiPath Orchestrator queues, assets, and credentials migrated?",
    answer:
      "We migrate UiPath Orchestrator transactional queues into Microsoft Dataverse tables and Power Automate Work Queues for parallel, multi-machine processing. Orchestrator Assets and credential vaults are transitioned securely into Power Platform Environment Variables and Azure Key Vaults governed by Microsoft Entra ID and Data Loss Prevention (DLP) policies.",
  },
  {
    id: 6,
    serial: "QUESTION 06",
    question: "Can you replace slow UiPath UI automation with faster API-first Power Automate connectors?",
    answer:
      "Yes. Rather than doing a blind 1:1 UI click-for-click rebuild, Softree follows an API-first modernization approach. Whenever a legacy UiPath bot scrapes data from SharePoint, Outlook, Excel, SAP, Salesforce, or Teams via UI selectors, we replace those brittle steps with Power Automate's 1,000+ native cloud connectors and REST APIs—making workflows up to 5x faster and immune to UI layout changes.",
  },
  {
    id: 7,
    serial: "QUESTION 07",
    question: "How do you ensure zero downtime and 100% accuracy during bot cutover?",
    answer:
      "We execute a structured parallel dual-run validation phase. Both the legacy UiPath bot and the new Power Automate Cloud/Desktop flow run against identical test and UAT payloads. Automated reconciliation logs verify identical transaction outputs, exception handling paths, SLA timings, and audit trails before switching production schedules over and decommissioning UiPath licenses.",
  },
  {
    id: 8,
    serial: "QUESTION 08",
    question: "What happens to UiPath Document Understanding and Attended/Unattended bot licensing?",
    answer:
      "UiPath Document Understanding pipelines are modernized into Microsoft AI Builder Intelligent Document Processing (IDP) and Azure AI Document Intelligence. Attended and unattended bots are right-sized across Power Automate Premium, Process, and Hosted Machine Group licenses—eliminating idle VDI capacity and maximizing existing Microsoft Azure Consumption Commitment (MACC) or M365 agreements.",
  },
];
