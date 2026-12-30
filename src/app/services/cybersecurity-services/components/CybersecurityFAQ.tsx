"use client";

import LightFAQExact from "@/components/homepage-light/LightFAQExact";

const CYBERSECURITY_FAQS = [
  {
    id: 1,
    serial: "question 01",
    question: "What are cybersecurity services, and why does my business need them?",
    answer:
      "Cybersecurity services help organizations identify vulnerabilities, assess security risks and improve the protection of their applications, infrastructure and business information.",
  },
  {
    id: 2,
    serial: "question 02",
    question: "What types of cybersecurity services does Softree Technology offer?",
    answer:
      "Our cybersecurity service offerings include penetration testing, web application penetration testing, cloud penetration testing and Microsoft 365 security assessments.",
  },
  {
    id: 3,
    serial: "question 03",
    question: "What is the difference between penetration testing and vulnerability assessment?",
    answer:
      "Vulnerability assessment focuses on identifying and classifying security weaknesses, while penetration testing involves controlled attempts to validate whether identified weaknesses can be exploited.",
  },
  {
    id: 4,
    serial: "question 04",
    question: "How often should businesses conduct cybersecurity assessments?",
    answer:
      "Assessment frequency depends on business risk, regulatory requirements, technology changes and the organization’s security policies. Regular assessments are recommended, particularly after significant infrastructure or application changes.",
  },
  {
    id: 5,
    serial: "question 05",
    question: "Can you assess cloud environments such as Microsoft Azure?",
    answer:
      "Cloud security assessments can evaluate configurations, access controls, workloads and other security aspects within the agreed scope of the cloud environment.",
  },
  {
    id: 6,
    serial: "question 06",
    question: "Do you provide web application and API security testing?",
    answer:
      "Yes. Web application and API penetration testing can help identify vulnerabilities related to authentication, authorization, application logic and data exposure.",
  },
  {
    id: 7,
    serial: "question 07",
    question: "What happens after security vulnerabilities are identified?",
    answer:
      "You receive documented findings, risk classifications and remediation recommendations to help your technical teams address the identified security weaknesses.",
  },
  {
    id: 8,
    serial: "question 08",
    question: "What information is required to start a security assessment?",
    answer:
      "The initial discussion typically covers your technology environment, assessment objectives, scope, business requirements and any relevant testing constraints.",
  },
];

export default function CybersecurityFAQ() {
  return (
    <LightFAQExact
      faqs={CYBERSECURITY_FAQS}
      eyebrow="CYBERSECURITY FAQS"
      headingLead="Frequently Asked Questions"
      headingAccent="About Cybersecurity Services"
      description="Have questions about cybersecurity testing, security assessments or choosing the right service? Find answers to common questions to help you understand your organization’s security requirements."
      containerClassName="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10"
    />
  );
}
