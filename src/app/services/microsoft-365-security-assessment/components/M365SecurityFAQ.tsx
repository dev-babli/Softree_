"use client";

import LightFAQExact from "@/components/homepage-light/LightFAQExact";

const M365_SECURITY_FAQS = [
  {
    id: 1,
    serial: "question 01",
    question: "What are Microsoft 365 Security Assessment Services?",
    answer:
      "Softree Technology provides Microsoft 365 security assessment services to help businesses identify tenant misconfigurations, identity risks, email security gaps, and data protection weaknesses. We review Microsoft 365 security controls and provide actionable recommendations to improve your organization's security posture.",
  },
  {
    id: 2,
    serial: "question 02",
    question: "What does Softree Technology include in a Microsoft 365 security assessment?",
    answer:
      "Our assessment covers Microsoft Entra ID, MFA, Conditional Access, Exchange Online, SharePoint, OneDrive, Microsoft Teams, and available security and compliance controls. We evaluate configurations, user permissions, email protection, and data-sharing policies based on your Microsoft 365 licensing and agreed assessment scope.",
  },
  {
    id: 3,
    serial: "question 03",
    question: "How does Softree assess Microsoft 365 identity and access security?",
    answer:
      "We review Microsoft Entra ID configurations, MFA enforcement, Conditional Access policies, privileged roles, user permissions, guest accounts, and application access. This helps identify excessive privileges, weak authentication settings, and potential unauthorized access risks.",
  },
  {
    id: 4,
    serial: "question 04",
    question: "Can Softree Technology assess Microsoft 365 email security?",
    answer:
      "Yes. We assess Exchange Online and available Defender for Office 365 settings, including anti-phishing and anti-malware policies, email authentication, mailbox permissions, and forwarding rules to identify weaknesses that could increase email-based security risks.",
  },
  {
    id: 5,
    serial: "question 05",
    question: "Does your Microsoft 365 security assessment cover SharePoint, OneDrive, and Teams?",
    answer:
      "Yes. Softree reviews SharePoint and OneDrive sharing permissions, anonymous access links, guest user controls, Teams collaboration policies, and external access settings to identify oversharing risks and improve business data protection.",
  },
  {
    id: 6,
    serial: "question 06",
    question: "How is Softree's Microsoft 365 security assessment different from Microsoft Secure Score?",
    answer:
      "Microsoft Secure Score provides security recommendations and baseline indicators. Softree Technology goes further by reviewing tenant configurations, identity permissions, security policies, and workload-specific settings to identify gaps and provide recommendations aligned with your business requirements.",
  },
  {
    id: 7,
    serial: "question 07",
    question: "What reports and deliverables does Softree provide after the assessment?",
    answer:
      "We provide a Microsoft 365 security assessment report, executive summary, prioritized security findings, configuration evidence, and remediation recommendations. These deliverables help your IT team understand identified risks and plan the necessary security improvements.",
  },
  {
    id: 8,
    serial: "question 08",
    question: "Will a Microsoft 365 security assessment disrupt our business operations?",
    answer:
      "Softree plans assessments to minimize disruption to your daily operations. Most configuration reviews use read-only access, and any activities that could affect users or services are discussed and agreed upon before testing begins.",
  },

];

export default function M365SecurityFAQ() {
  return (
    <LightFAQExact
      faqs={M365_SECURITY_FAQS}
      containerClassName="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10"
    />
  );
}
