"use client";

import LightFAQExact from "@/components/homepage-light/LightFAQExact";

const PENETRATION_TESTING_FAQS = [
  {
    id: 1,
    serial: "question 01",
    question: "What do Softree's Penetration Testing Services cover?",
    answer:
      "Softree's penetration testing services help businesses identify security weaknesses across web applications, mobile applications, APIs, internal and external networks, enterprise infrastructure, and supported cloud environments. Every assessment is structured around your approved scope and business priorities, combining systematic vulnerability identification, controlled validation within agreed boundaries, contextual risk classification, and practical remediation guidance that engineering and security teams can act on quickly.",
  },
  {
    id: 2,
    serial: "question 02",
    question: "How is manual penetration testing different from an automated vulnerability scan?",
    answer:
      "Automated vulnerability scanners are useful for spotting known software signatures, outdated components, and common configuration issues across large asset lists, but they frequently miss deeper contextual flaws and can generate noisy false positives. Structured penetration testing goes further by evaluating authentication flows, authorization boundaries, session handling, input validation, and business logic manually—revealing realistic weaknesses and providing clear, verified evidence rather than raw scanner output.",
  },
  {
    id: 3,
    serial: "question 03",
    question: "How are the testing scope, access boundaries, and authorization established?",
    answer:
      "Softree can work directly with your stakeholders before any active testing begins to document clear assessment objectives, target assets, IP ranges, URLs, cloud accounts, and excluded systems. We also agree on access requirements, user roles, testing windows, communication contacts, and operational safeguards so every testing activity stays strictly authorized, transparent, and safe for your production or staging environments.",
  },
  {
    id: 4,
    serial: "question 04",
    question: "Which types of penetration testing engagements does Softree Technology support?",
    answer:
      "Depending on your environment and security goals, Softree Technology supports network penetration testing (both internal and external), web application penetration testing, API penetration testing, cloud security configuration and penetration testing, and infrastructure assessments. You can engage our team for a single focused application or API prior to release, a broader multi-system assessment across enterprise networks and cloud accounts, or periodic retesting cycles.",
  },
  {
    id: 5,
    serial: "question 05",
    question: "What deliverables and documentation will we receive after testing?",
    answer:
      "At the end of an engagement, your team receives a structured penetration testing report package tailored for both leadership and engineering stakeholders. It includes an executive summary highlighting overall posture and priority themes, a technical assessment report detailing affected systems, risk and severity classifications, supporting evidence and reproduction notes for confirmed issues, practical remediation recommendations, and a retesting validation report when follow-up verification is included.",
  },
  {
    id: 6,
    serial: "question 06",
    question: "Will penetration testing disrupt our live applications or internal systems?",
    answer:
      "Our assessments are designed around controlled validation and agreed operational safeguards to minimize disruption risk. Before testing starts, we confirm whether work will run against staging, pre-production, or live environments, establish acceptable testing windows and rate limits, avoid destructive techniques, and maintain open communication with your technical contacts throughout the engagement so any unusual behavior can be addressed immediately.",
  },
  {
    id: 7,
    serial: "question 07",
    question: "Do you provide follow-up retesting after our team fixes the findings?",
    answer:
      "Yes. Where retesting is included in the engagement scope, our assessors perform agreed follow-up validation once your developers and infrastructure engineers have deployed patches, code fixes, or configuration updates. We verify whether each addressed vulnerability has been effectively resolved, confirm no obvious regression remains on the affected component, and issue an updated status summary in the final assessment report.",
  },
  {
    id: 8,
    serial: "question 08",
    question: "How long does a penetration testing engagement typically take?",
    answer:
      "Engagement duration depends on the number and complexity of in-scope assets—such as how many web applications, user roles, API endpoints, network segments, or cloud accounts require evaluation—as well as environment readiness and access provisioning. During initial scoping, we review your target architecture and timeline goals to propose a realistic schedule covering discovery, testing, risk analysis, reporting, and optional follow-up retesting.",
  },
];

export default function PenetrationTestingFAQ() {
  return (
    <LightFAQExact
      faqs={PENETRATION_TESTING_FAQS}
      containerClassName="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10"
      sectionClassName="!py-8 sm:!py-10 lg:!py-12 !bg-transparent"
    />
  );
}
