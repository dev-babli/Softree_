export interface FAQItem {
  id: number;
  serial: string;
  question: string;
  answer: string;
}

export const uipathPowerAutomateFAQs: FAQItem[] = [
  {
    id: 1,
    serial: "question 01",
    question: "What is UiPath to Power Automate migration?",
    answer:
      "UiPath to Power Automate migration is the process of transitioning existing robotic process automation (RPA) workflows from UiPath to Microsoft Power Automate. It involves assessing existing automations, mapping workflow activities, rebuilding business logic, configuring application connections, and validating migrated processes. This helps organizations modernize their automation environment and leverage Microsoft Power Automate cloud flows, desktop flows, and business application integrations.",
  },
  {
    id: 2,
    serial: "question 02",
    question: "What UiPath to Power Automate migration services does Softree offer?",
    answer:
      "Softree's proposed UiPath to Power Automate migration services cover workflow assessment, automation analysis, UiPath activity mapping, workflow redesign, Power Automate cloud flow development, desktop flow development, application integration, migration testing, and performance optimization. The migration approach is planned around your existing RPA environment, business processes, application dependencies, and automation requirements.",
  },
  {
    id: 3,
    serial: "question 03",
    question: "Can existing UiPath workflows be converted to Power Automate?",
    answer:
      "Yes. Existing UiPath workflows can be migrated by mapping their activities, conditions, variables, triggers, and business logic to suitable Power Automate actions and capabilities. However, migration is not always a direct one-to-one conversion. Some UiPath activities, custom components, integrations, and complex automation processes may require redesign or redevelopment using Power Automate cloud flows, desktop flows, and connectors.",
  },
  {
    id: 4,
    serial: "question 04",
    question: "What is the difference between Power Automate cloud flows and desktop flows?",
    answer:
      "Power Automate cloud flows automate processes across cloud services and connected applications using triggers, actions, and connectors. Power Automate desktop flows automate tasks performed through desktop applications, websites, and user interfaces. During UiPath migration, the appropriate flow type is selected based on how the original automation operates, its application dependencies, execution requirements, and business process logic.",
  },
  {
    id: 5,
    serial: "question 05",
    question: "Can Power Automate integrate with our existing business applications and systems?",
    answer:
      "Yes. Microsoft Power Automate supports integrations with Microsoft 365, SharePoint, Teams, Dynamics 365, Dataverse, SQL Server, and many other business applications through standard and custom connectors. REST APIs and other integration methods can also be used where required. During migration, existing UiPath application connections are reviewed and reconfigured to support the target Power Automate workflows.",
  },
  {
    id: 6,
    serial: "question 06",
    question: "How do you handle testing and validation after UiPath migration?",
    answer:
      "Migration testing involves checking workflow execution, business rules, application connectivity, data handling, exception handling, and automation outputs. Migrated Power Automate processes are compared against the expected results of the original UiPath workflows to identify discrepancies. This validation helps confirm that essential business processes continue to operate accurately and reliably after migration.",
  },
  {
    id: 7,
    serial: "question 07",
    question: "What are the benefits of migrating from UiPath to Microsoft Power Automate?",
    answer:
      "Migrating from UiPath to Microsoft Power Automate can help organizations align automation with their Microsoft technology environment, connect workflows with Microsoft 365 and other business applications, and manage cloud and desktop automation through the Power Platform. It can also simplify certain integration and workflow management requirements. The benefits depend on the existing UiPath architecture, licensing, application landscape, and migration objectives.",
  },
  {
    id: 8,
    serial: "question 08",
    question: "How long does a UiPath to Power Automate migration take?",
    answer:
      "The migration timeline depends on the number of UiPath workflows, automation complexity, custom activities, application integrations, dependencies, and testing requirements. Straightforward workflows may be migrated in a shorter timeframe, while large RPA environments involving complex business logic, desktop automation, and multiple system integrations may require several weeks or months. A migration assessment helps define the project scope, priorities, milestones, and estimated delivery timeline.",
  },
];
