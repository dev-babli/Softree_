export const faqs = [
  {
    id: 1,
    serial: "question 01",
    question: "What is Azure OpenAI development, and how does Softree deliver enterprise solutions?",
    answer:
      "Azure OpenAI development builds production apps powered by OpenAI models inside your dedicated Azure subscription. We support GPT-4o, GPT-4o-mini, and text-embedding-3 models. Softree provides Azure OpenAI consulting services, landing zone provisioning, and architecture design. We also handle API middleware, custom copilots, and ongoing model evaluation.",
  },
  {
    id: 2,
    serial: "question 02",
    question: "How is Azure OpenAI different and more secure than using public OpenAI APIs directly?",
    answer:
      "Azure OpenAI guarantees that your enterprise data is never used to train foundation models. All data stays inside your chosen Azure region. It integrates natively with Microsoft Entra ID (SSO/MFA), Azure VNet private endpoints, and Customer-Managed Keys. Azure OpenAI also includes Content Safety filtering and supports HIPAA, SOC 2 Type II, and ISO 27001 compliance.",
  },
  {
    id: 3,
    serial: "question 03",
    question: "How do you prevent hallucinations and ensure grounded enterprise accuracy?",
    answer:
      "We build Retrieval-Augmented Generation (RAG) with Azure AI Search, hybrid vector retrieval, and semantic re-ranking. Every response cites verifiable internal sources to keep answers grounded. We also add schema validators, prompt guardrails, and automated evaluation suites. These check relevance, faithfulness, and latency before production launch.",
  },
  {
    id: 4,
    serial: "question 04",
    question: "What security, network isolation, and access controls are implemented?",
    answer:
      "We establish secure landing zones adhering to the Microsoft Cloud Adoption Framework (CAF). Key controls include zero public internet exposure via Azure Private Link, least-privilege Role-Based Access Control (RBAC) via Entra ID, Azure Key Vault for API secrets, data-at-rest encryption with customer keys, and continuous audit logging via Azure Monitor and Log Analytics.",
  },
  {
    id: 5,
    serial: "question 05",
    question: "Can Softree integrate Azure OpenAI with Microsoft 365, Teams, and Dynamics 365?",
    answer:
      "Yes. Our engineers build custom copilots and assistants that interface seamlessly with Microsoft Graph, SharePoint libraries, Microsoft Teams bots, Power Platform (Power Automate & Power Apps), and Dynamics 365 CRM/ERP. All interactions maintain user-level permission awareness, ensuring employees only retrieve data they are authorized to access.",
  },
  {
    id: 6,
    serial: "question 06",
    question: "How do you manage Azure OpenAI token consumption and control cloud costs?",
    answer:
      "We set up multi-tier token governance using prompt caching and semantic caching with Redis or Cosmos DB. Dynamic model tiering routes simple tasks to GPT-4o-mini and complex reasoning to GPT-4o. Prompt compression and Azure Cost Management budget alerts help prevent runaway spending.",
  },
  {
    id: 7,
    serial: "question 07",
    question: "What is the typical deployment timeline for an enterprise Azure OpenAI pilot?",
    answer:
      "A typical Azure OpenAI implementation progresses through a structured 4 to 8-week cycle: Weeks 1–2 focus on use case prioritization, Azure landing zone setup, and security compliance review. Weeks 3–5 encompass RAG ingestion pipelines, vector indexing, and prototype API integration. Weeks 6–8 involve security penetration testing, prompt tuning, user acceptance testing (UAT), and phased production deployment.",
  },
  {
    id: 8,
    serial: "question 08",
    question: "Who owns the intellectual property, code, and custom model assets after project completion?",
    answer:
      "Your organization retains 100% intellectual property ownership of all custom software, API wrappers, RAG indexing pipelines, system prompt architectures, and fine-tuned model artifacts. Softree provides complete source code delivery to your private Azure DevOps or GitHub repositories alongside architectural runbooks and knowledge-transfer workshops.",
  },
];
