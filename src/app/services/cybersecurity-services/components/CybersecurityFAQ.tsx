"use client";

import LightFAQExact from "@/components/homepage-light/LightFAQExact";

const CYBERSECURITY_FAQS = [
  {
    id: 1,
    serial: "question 01",
    question: "What do Softree's Cybersecurity Services cover?",
    answer:
      "Softree provides specialized penetration testing, vulnerability assessments (VAPT), API and microservices security audits, cloud infrastructure reviews across Azure, AWS, and GCP, Microsoft 365 and Power Platform security assessments, and DevSecOps CI/CD pipeline hardening tailored to production enterprise environments.",
  },
  {
    id: 2,
    serial: "question 02",
    question: "How is manual penetration testing different from an automated vulnerability scan?",
    answer:
      "Automated scanners only flag known signatures and often generate noisy false positives. Softree's manual penetration testing simulates real-world attackers to uncover complex business-logic flaws, broken object-level authorization (BOLA/IDOR), authentication bypasses, and chained exploit paths with verified proof-of-concept evidence.",
  },
  {
    id: 3,
    serial: "question 03",
    question: "Which security methodologies and frameworks do you follow?",
    answer:
      "Our assessments align with PTES, OWASP Top 10, OWASP ASVS, OWASP API Security Top 10, OWASP LLM Top 10, NIST SP 800-53, and CIS Benchmarks. We also map findings cleanly to ISO 27001 and SOC 2 readiness controls so compliance teams can act immediately.",
  },
  {
    id: 4,
    serial: "question 04",
    question: "Can you assess Microsoft 365, Entra ID, and Power Platform environments?",
    answer:
      "Yes. Alongside custom web apps and cloud workloads, Softree conducts targeted security reviews for Microsoft Entra ID, Conditional Access policies, SharePoint external sharing, SPFx components, and Power Platform connectors to enforce tenant isolation, least privilege, and DLP protections.",
  },
  {
    id: 5,
    serial: "question 05",
    question: "What deliverables do we receive after a security assessment?",
    answer:
      "You receive an Executive Summary for leadership, a Detailed Vulnerability Assessment Report, a CVSS v3.1 Risk Prioritization Matrix, reproducible HTTP and code-level Evidence, tailored Remediation Playbooks for your stack, and a formal Retesting and Validation Report after fixes ship.",
  },
  {
    id: 6,
    serial: "question 06",
    question: "Do you provide post-remediation retesting once fixes are deployed?",
    answer:
      "Yes. After your engineering team implements the recommended patches and configuration updates, our assessors perform adversarial retesting against every reported finding to confirm complete remediation and issue an updated validation and closure summary.",
  },
  {
    id: 7,
    serial: "question 07",
    question: "Can Softree integrate security controls directly into our CI/CD pipelines?",
    answer:
      "Yes. Beyond point-in-time penetration testing, our DevSecOps engineers integrate SAST, DAST, container image scanning, SBOM checks, and secret-detection gates into GitHub Actions, Azure DevOps, and GitLab pipelines to prevent regressions prior to deployment.",
  },
  {
    id: 8,
    serial: "question 08",
    question: "How is engagement scope defined and how quickly can testing begin?",
    answer:
      "We start with a focused scoping session covering your target applications, API endpoints, cloud accounts, and compliance deadlines. Once rules of engagement and environment access are confirmed, our security testing team aligns on milestones and begins structured reconnaissance and assessment right away.",
  },
];

export default function CybersecurityFAQ() {
  return (
    <LightFAQExact
      faqs={CYBERSECURITY_FAQS}
      containerClassName="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10"
    />
  );
}
