"use client";

import React, { useState, useRef, useEffect } from "react";
import { ArrowLeft, Send, Bot, User, Sparkles, X } from "lucide-react";
import Link from "next/link";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  time: string;
  link?: { text: string; href: string };
}

interface ChatbotConversationProps {
  onBack: () => void;
  onClose: () => void;
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: "welcome-1",
    sender: "bot",
    text: "Hello! 👋 Welcome to Softree Technology. I'm your AI assistant. How can I help you accelerate your enterprise AI, cloud migration, or software engineering initiatives today?",
    time: "Just now",
  },
];

const SUGGESTIONS = [
  "AI Development & Copilots",
  "Amazon Bedrock AgentCore",
  "Cloud & Data Migration",
  "Talk to Engineering Team",
];

export default function ChatbotConversation({
  onBack,
  onClose,
}: ChatbotConversationProps) {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (textToSend?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputValue("");
    setIsTyping(true);

    // Simulate intelligent bot response
    setTimeout(() => {
      let botResponse = "Thank you for reaching out! Softree specializes in enterprise AI development, autonomous agents, and cloud modernization. Our engineering squad can help tailor the right solution for your workflows.";
      let botLink: { text: string; href: string } | undefined = {
        text: "Contact Our AI Specialists →",
        href: "/contact",
      };

      const lower = text.toLowerCase();
      if (lower.includes("bedrock") || lower.includes("agentcore")) {
        botResponse = "Amazon Bedrock AgentCore enables businesses to deploy production-ready autonomous agents with secure runtimes, short/long-term memory, API tool gateways, and continuous CloudWatch observability.";
        botLink = {
          text: "Explore Bedrock AgentCore Services →",
          href: "/services/amazon-bedrock-agentcore-development",
        };
      } else if (lower.includes("migration") || lower.includes("tableau") || lower.includes("fabric")) {
        botResponse = "Softree provides zero-loss automated migrations across Tableau to Power BI, SQL Server to Fabric, and Tableau Server to Cloud with automated DAX conversion and data validation.";
        botLink = {
          text: "Explore Migration Services →",
          href: "/services/tableau-migration-services",
        };
      } else if (lower.includes("ai") || lower.includes("copilot") || lower.includes("agent")) {
        botResponse = "We build custom Copilots, production RAG pipelines, multi-agent reasoning networks (LangGraph, Strands), and intelligent workflow automation designed for secure enterprise environments.";
        botLink = {
          text: "View AI Development Services →",
          href: "/services/ai-development-services",
        };
      } else if (lower.includes("team") || lower.includes("call") || lower.includes("hire") || lower.includes("contact")) {
        botResponse = "Our engineering leads and offshore architects are available for a 30-minute discovery consultation to discuss your roadmap, feasibility, and squad structure.";
        botLink = {
          text: "Schedule a Discovery Call →",
          href: "/contact",
        };
      }

      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: botResponse,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        link: botLink,
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 900);
  };

  return (
    <div className="flex flex-col h-[520px] max-h-[80vh] w-full bg-white rounded-[20px] sm:rounded-[24px] overflow-hidden shadow-2xl border border-slate-200">
      {/* Header with Back button and Status */}
      <div className="bg-[#FF5414] text-white px-4 py-3.5 flex items-center justify-between shadow-xs shrink-0 select-none">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onBack}
            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/35 flex items-center justify-center transition-colors cursor-pointer text-white"
            title="Back to menu"
            aria-label="Back to menu"
          >
            <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
          </button>

          <div className="flex flex-col">
            <span className="text-[14px] font-bold text-white leading-tight">
              Live AI Support
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] font-medium text-white/90">
                Online · Instant replies
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/35 flex items-center justify-center transition-colors cursor-pointer text-white"
          title="Close chat"
          aria-label="Close chat"
        >
          <X className="w-4 h-4 stroke-[2.5]" />
        </button>
      </div>

      {/* Messages Thread */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5 chatbot-scrollbar bg-slate-50/60">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-end gap-2 ${
              msg.sender === "user" ? "justify-end" : "justify-start"
            }`}
          >
            {msg.sender === "bot" && (
              <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center p-1 border border-slate-200 shrink-0 shadow-xs mb-1 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logo/softree-logo-symbol.png"
                  alt="Softree"
                  className="w-full h-full object-contain"
                />
              </div>
            )}

            <div
              className={`max-w-[82%] sm:max-w-[78%] rounded-2xl px-4 py-2.5 text-[13.5px] leading-relaxed ${
                msg.sender === "user"
                  ? "bg-[#FF5414] text-white rounded-br-xs shadow-xs"
                  : "bg-white text-slate-800 border border-slate-200/80 rounded-bl-xs shadow-xs"
              }`}
            >
              <p className="whitespace-pre-wrap">{msg.text}</p>
              {msg.link && (
                <div className="mt-2.5 pt-2 border-t border-slate-100">
                  <Link
                    href={msg.link.href}
                    className="inline-flex items-center gap-1 text-[12px] font-bold text-[#FF5414] hover:underline"
                  >
                    <span>{msg.link.text}</span>
                  </Link>
                </div>
              )}
              <span
                className={`text-[10px] block mt-1 ${
                  msg.sender === "user" ? "text-orange-200 text-right" : "text-slate-400"
                }`}
              >
                {msg.time}
              </span>
            </div>

            {msg.sender === "user" && (
              <div className="w-7 h-7 rounded-full bg-slate-700 flex items-center justify-center text-white shrink-0 shadow-xs mb-1">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-slate-400 text-xs pl-2">
            <div className="w-7 h-7 rounded-full bg-[#FF5414]/15 flex items-center justify-center text-[#FF5414] shrink-0">
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
            </div>
            <div className="bg-white border border-slate-200 px-3 py-1.5 rounded-full flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" />
              <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:0.2s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Prompt Chips */}
      {messages.length <= 3 && (
        <div className="px-3 py-2 bg-white border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
          {SUGGESTIONS.map((sug, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleSend(sug)}
              className="text-[11px] font-medium text-slate-700 bg-slate-100 hover:bg-orange-50 hover:text-orange-600 px-2.5 py-1 rounded-full whitespace-nowrap border border-slate-200/80 transition-colors shrink-0"
            >
              {sug}
            </button>
          ))}
        </div>
      )}

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
      >
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ask about AI, Migration, Power Platform..."
          className="flex-1 px-3.5 py-2 text-[13.5px] bg-slate-50 border border-slate-200 rounded-full focus:outline-none focus:border-[#FF5414] focus:bg-white text-slate-900 transition-colors"
        />
        <button
          type="submit"
          disabled={!inputValue.trim()}
          aria-label="Send message"
          className="w-9 h-9 rounded-full bg-[#FF5414] hover:bg-[#e0480e] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center text-white transition-colors shrink-0"
        >
          <Send className="w-4 h-4 ml-0.5" />
        </button>
      </form>
    </div>
  );
}
