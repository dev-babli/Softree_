"use client";

import React, { useState } from "react";
import { ArrowLeft, CheckCircle2, Loader2, Phone, X } from "lucide-react";

interface ChatbotCallbackFormProps {
  onBack: () => void;
  onClose: () => void;
}

export default function ChatbotCallbackForm({
  onBack,
  onClose,
}: ChatbotCallbackFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) {
      errs.name = "Full name is required";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      errs.email = "Work email is required";
    } else if (!emailRegex.test(formData.email.trim())) {
      errs.email = "Please enter a valid work email";
    }

    const phoneClean = formData.phone.replace(/[^0-9+]/g, "");
    if (!formData.phone.trim()) {
      errs.phone = "Phone number is required";
    } else if (phoneClean.length < 8) {
      errs.phone = "Enter a valid phone number (min 8 digits)";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;

    setIsSubmitting(true);
    const form = e.currentTarget;
    const formPayload = new FormData(form);

    formPayload.set("_subject", `Callback Request from Softree AI Assistant: ${formData.name}`);
    formPayload.set("name", formData.name);
    formPayload.set("email", formData.email);
    formPayload.set("phone", formData.phone);
    formPayload.set("message", formData.message || "Requested callback via Softree AI Assistant");

    try {
      const response = await fetch("https://formspree.io/f/mbdwbkad", {
        method: "POST",
        body: formPayload,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        const errorData = await response.json().catch(() => null);
        const errorMsg =
          errorData?.errors?.[0]?.message ||
          "Something went wrong while submitting. Please try again or email sales@softreetechnology.com.";
        setSubmitError(errorMsg);
      }
    } catch {
      setSubmitError("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col h-[520px] max-h-[80vh] w-full bg-white rounded-[20px] sm:rounded-[24px] overflow-hidden shadow-2xl border border-slate-200">
      {/* Header */}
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
              Request a Callback
            </span>
            <span className="text-[11px] font-medium text-white/90">
              Direct connection with our architects
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/35 flex items-center justify-center transition-colors cursor-pointer text-white"
          title="Close"
          aria-label="Close"
        >
          <X className="w-4 h-4 stroke-[2.5]" />
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 chatbot-scrollbar bg-slate-50/50">
        {isSubmitted ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-4 py-8 chatbot-fade-animate">
            <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mb-3.5 shadow-sm">
              <CheckCircle2 className="w-8 h-8 stroke-[2.2]" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1.5">
              Callback Request Received!
            </h3>
            <p className="text-xs sm:text-[13px] text-slate-600 max-w-xs leading-relaxed mb-6">
              Thank you, <span className="font-semibold text-slate-900">{formData.name}</span>. A Softree engineering specialist will call you at{" "}
              <span className="font-semibold text-slate-900">{formData.phone}</span> shortly.
            </p>
            <button
              type="button"
              onClick={onBack}
              className="px-5 py-2.5 rounded-full bg-[#FF5414] hover:bg-[#e0480e] text-white text-xs font-bold transition-all shadow-sm active:scale-95"
            >
              Return to Main Menu
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <input type="hidden" name="_subject" value="Callback Request from Softree AI Assistant" />
            <input type="text" name="_gotcha" className="hidden" tabIndex={-1} />

            <div>
              <label className="block text-[11.5px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Sarah Jenkins"
                className={`w-full px-3 py-2 text-xs bg-white border rounded-lg focus:outline-none transition-colors text-slate-900 ${errors.name ? "border-red-400 focus:border-red-500" : "border-slate-200 focus:border-[#FF5414]"
                  }`}
              />
              {errors.name && <p className="text-[10.5px] text-red-500 mt-0.5">{errors.name}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11.5px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Work Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@company.com"
                  className={`w-full px-3 py-2 text-xs bg-white border rounded-lg focus:outline-none transition-colors text-slate-900 ${errors.email ? "border-red-400 focus:border-red-500" : "border-slate-200 focus:border-[#FF5414]"
                    }`}
                />
                {errors.email && <p className="text-[10.5px] text-red-500 mt-0.5">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-[11.5px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+1 (555) 000-0000"
                  className={`w-full px-3 py-2 text-xs bg-white border rounded-lg focus:outline-none transition-colors text-slate-900 ${errors.phone ? "border-red-400 focus:border-red-500" : "border-slate-200 focus:border-[#FF5414]"
                    }`}
                />
                {errors.phone && <p className="text-[10.5px] text-red-500 mt-0.5">{errors.phone}</p>}
              </div>
            </div>

            <div>
              <label className="block text-[11.5px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                How We Can Help You
              </label>
              <textarea
                name="message"
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell us about your requirements, project, or how our team can help you..."
                className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#FF5414] text-slate-900 resize-none"
              />
            </div>

            {submitError && (
              <p className="text-[11px] text-red-500 bg-red-50 p-2.5 rounded-lg border border-red-200/80 leading-normal">
                {submitError}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 px-4 rounded-xl bg-[#FF5414] hover:bg-[#e0480e] disabled:opacity-60 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-sm active:scale-98 cursor-pointer mt-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Submitting Request...</span>
                </>
              ) : (
                <>
                  <Phone className="w-4 h-4" />
                  <span>Request Callback</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
