"use client";

import LightFAQExact from "@/components/homepage-light/LightFAQExact";

const WEB_APP_PENTEST_FAQS = [
  {
    id: 1,
    serial: "question 01",
    question: "What is covered in a Web Application Penetration Testing engagement?",
    answer:
      "Softree evaluates web application architecture, authentication mechanisms, session management, authorization and role boundaries, input validation, exposed endpoints, connected APIs, and selected business workflows. Every assessment follows your approved testing scope and results in prioritized security findings with practical remediation guidance.",
  },
  {
    id: 2,
    serial: "question 02",
    question: "How is web application penetration testing different from automated scanning?",
    answer:
      "Automated scanners detect known signatures and common misconfigurations quickly, but they frequently miss multi-step logic flaws, broken object-level authorization, and session-handling weaknesses. Structured penetration testing combines targeted tooling with manual evaluation of user roles, API behavior, and business workflows to produce verified findings with fewer false positives.",
  },
  {
    id: 3,
    serial: "question 03",
    question: "How are testing scope, user roles, and authorization defined before testing starts?",
    answer:
      "Before any active assessment begins, Softree collaborates with your technical stakeholders to document target URLs, environments, API endpoints, test accounts, user roles, exclusions, and operational safeguards. This ensures all security testing stays strictly authorized, transparent, and safe for your staging or production systems.",
  },
  {
    id: 4,
    serial: "question 04",
    question: "Do you test authenticated areas and multi-role permissions?",
    answer:
      "Yes. Using approved test accounts across your defined user roles, testers evaluate login flows, password reset procedures, session token lifecycle, privilege boundaries, and access controls to confirm users cannot access restricted functionality or other accounts' data.",
  },
  {
    id: 5,
    serial: "question 05",
    question: "What deliverables will our engineering team receive after testing?",
    answer:
      "You receive an executive summary outlining overall risk posture, a technical assessment report detailing affected endpoints and components, severity classifications, sanitized evidence and reproduction steps, practical remediation recommendations, and a retesting validation report when follow-up verification is included.",
  },
  {
    id: 6,
    serial: "question 06",
    question: "Will web application penetration testing disrupt our live application?",
    answer:
      "Assessments are carried out with controlled validation and agreed operational safeguards to minimize disruption risk. Softree confirms target environments (staging, pre-production, or live), rate limits, and communication contacts upfront so your team stays informed throughout testing.",
  },
  {
    id: 7,
    serial: "question 07",
    question: "Do you offer retesting after vulnerabilities are fixed?",
    answer:
      "Yes. Where retesting is included in the engagement scope, follow-up testing verifies whether each addressed vulnerability has been resolved, checks for regressions on affected routes, and provides an updated closure status summary.",
  },
  {
    id: 8,
    serial: "question 08",
    question: "How can our team get started with Softree for web application penetration testing?",
    answer:
      "Share your web application overview, approximate number of modules and user roles, API integrations, preferred environment, and target timeline through the contact form below. From there, we align on an authorized testing scope, methodology, schedule, and deliverables tailored to your security goals.",
  },
];

export default function WebApplicationPenetrationFAQ() {
  return (
    <LightFAQExact
      faqs={WEB_APP_PENTEST_FAQS}
      containerClassName="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10"
      sectionClassName="!py-8 sm:!py-10 lg:!py-12 !bg-transparent"
    />
  );
}
