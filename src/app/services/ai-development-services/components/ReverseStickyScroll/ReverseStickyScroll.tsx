"use client";

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import Link from 'next/link';
import './ReverseStickyScroll.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const ReverseStickyScroll = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    // Use GSAP ScrollTrigger safely without duplicating full page RAF
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    let lenis: Lenis | null = null;

    if (!isMobile) {
      lenis = new Lenis();
      lenis.on('scroll', ScrollTrigger.update);
      const raf = (time: number) => {
        lenis?.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }

    // Grab all section elements inside our container
    const sections = gsap.utils.toArray<HTMLElement>('.rss_section');

    sections.forEach((section, i) => {
      const innerContainer = section.querySelector('.rss_container');
      if (!innerContainer) return;

      // 1. Entrance Rotation Animation (for sections after the first one)
      if (i > 0) {
        const startRotation = isMobile ? 8 : 20;
        gsap.set(innerContainer, {
          rotation: startRotation,
          transformOrigin: 'bottom left',
        });

        gsap.to(innerContainer, {
          rotation: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'top 25%',
            scrub: true,
          },
        });

        // Keep previous card fully visible & interactive while the new card is entering.
        // Only subtly scale/dim as the new card actually takes over the upper viewport.
        const prevContainer = sections[i - 1]?.querySelector('.rss_container');
        if (prevContainer) {
          gsap.to(prevContainer, {
            scale: 0.96,
            opacity: 0.25,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 35%',
              end: 'top top',
              scrub: true,
            },
          });
        }
      }

      // 2. Sticky Pinning Animation (for sections before the last one)
      if (i < sections.length - 1) {
        ScrollTrigger.create({
          trigger: section,
          start: 'bottom bottom',
          end: 'bottom top',
          pin: true,
          pinSpacing: false,
        });
      }
    });

    // Cleanup function
    return () => {
      lenis?.destroy();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="rss_wrap">
      {[
        {
          num: "01",
          title: "AI Agent ",
          titleSplit: "AI Agent<br />Development",
          desc: "Build task-focused AI agents that understand requests and retrieve business data. Agents safely use approved tools and APIs to finish multi-step workflows.",
          bg: "#C94716", text: "#ffffff",
          link: "/services/ai-agents-development"
        },
        {
          num: "02",
          title: "Multi-Agent Systems",
          titleSplit: "Multi-Agent<br />Systems",
          desc: "Coordinate specialized agents to divide complex tasks, share relevant context, and complete connected business workflows.",
          bg: "#111111", text: "#f5f5f5",
          link: "/services/multi-agent-systems-development"
        },
        {
          num: "03",
          title: "RAG & Enterprise Knowledge",
          titleSplit: "RAG-Powered AI Agents",
          desc: "Retrieval-Augmented Generation (RAG) connects AI models to your business documents and databases. Responses draw directly on verified company knowledge for greater accuracy.",
          bg: "#fcfbf9", text: "#111111",
          link: "/services/enterprise-rag-development"
        },
        {
          num: "04",
          title: "AI Copilots",
          titleSplit: "AI<br />Copilots",
          desc: "Build copilots that help employees and customers find information, get task guidance, and complete routine actions across business applications.",
          bg: "#18181b", text: "#f5f5f5",
          link: "/services/ai-copilot-development"
        },
        {
          num: "05",
          title: "Generative AI",
          titleSplit: "Generative AI Solutions",
          desc: "Create generative AI applications for content drafting, document summarization, information extraction, and conversational assistance.",
          bg: "#fcfbf9", text: "#111111",
          link: "/services/generative-ai"
        },
        {
          num: "06",
          title: "Azure OpenAI",
          titleSplit: "Azure OpenAI Solutions",
          desc: "Develop Azure OpenAI applications that connect language models with business data and Microsoft services, using access controls suited to the environment.",
          bg: "#2A2A2A", text: "#f5f5f5",
          link: "/services/azure-openai-development"
        }
      ].map((card, idx) => (
        <section key={idx} className={`rss_section rss_s${idx + 1}`} style={{ zIndex: idx + 1 }}>
          <div className="rss_container flex flex-col items-start text-left" style={{ backgroundColor: card.bg, color: card.text }}>
            <p className="rss_tag">{card.num} — {card.title}</p>
            <hr className="rss_hr w-full" />
            <div className="w-full text-left">
              <h2 className="rss_big text-left" dangerouslySetInnerHTML={{ __html: card.titleSplit }}></h2>
            </div>
            <hr className="rss_hr w-full" />
            <p className="rss_sub text-left">{card.desc}</p>

            <div className="rss_btn_wrap mt-auto pt-10 flex justify-start w-full relative z-30 pointer-events-auto">
              <Link
                href={card.link}
                prefetch={true}
                className="typo-button-lg inline-flex items-center gap-2 px-8 py-3.5 border rounded-full transition-all duration-300 hover:opacity-75 hover:scale-105 active:scale-95 cursor-pointer pointer-events-auto select-auto"
                style={{ borderColor: card.text, color: card.text }}
              >
                Learn More <span className="text-lg leading-none">→</span>
              </Link>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
};