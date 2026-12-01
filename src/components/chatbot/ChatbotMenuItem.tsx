"use client";

import React from "react";
import Link from "next/link";

export interface ChatbotMenuItemProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick?: () => void;
  href?: string;
  external?: boolean;
  isLast?: boolean;
}

export default function ChatbotMenuItem({
  title,
  description,
  icon,
  onClick,
  href,
  external = false,
  isLast = false,
}: ChatbotMenuItemProps) {
  const content = (
    <div className="flex items-center gap-3.5 px-5 py-3.5 hover:bg-orange-50/80 active:bg-orange-100/70 transition-colors duration-150 cursor-pointer text-left group">
      {/* Icon Area */}
      <div className="shrink-0 flex items-center justify-center w-9 h-9">
        {icon}
      </div>

      {/* Text Info */}
      <div className="flex-1 min-w-0 pr-1">
        <div className="text-[14.5px] font-bold text-slate-900 leading-snug group-hover:text-orange-600 transition-colors">
          {title}
        </div>
        <div className="text-[12.5px] text-slate-500 font-normal leading-snug mt-0.5 truncate">
          {description}
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-full">
      {href ? (
        external ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClick}
            className="block text-inherit no-underline"
          >
            {content}
          </a>
        ) : (
          <Link href={href} onClick={onClick} className="block text-inherit no-underline">
            {content}
          </Link>
        )
      ) : (
        <button
          type="button"
          onClick={onClick}
          className="w-full text-left bg-transparent border-0 p-0 text-inherit focus:outline-none focus-visible:bg-orange-50/80"
        >
          {content}
        </button>
      )}

      {/* Subtle Divider (omitted on the last item) */}
      {!isLast && <div className="border-b border-slate-100 mx-5" />}
    </div>
  );
}
