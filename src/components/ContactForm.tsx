"use client";

import { useState, FormEvent } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2, MessageCircle } from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site-config";

interface FormState {
  name: string;
  phone: string;
  email: string;
  location: string;
  service: string;
  budget: string;
  message: string;
}

const INITIAL_STATE: FormState = {
  name: "",
  phone: "",
  email: "",
  location: "Chennai",
  service: "Residential Interiors",
  budget: "₹10L – ₹25L",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setFeedback(
          data.error || "Please check your details and try again."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ||
          "Thank you! Our senior design consultant will reach out within 24 hours."
      );
      setForm(INITIAL_STATE);
    } catch {
      setStatus("error");
      setFeedback(
        "Unable to submit right now. Please try again or reach us directly on WhatsApp."
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-[#222222]/10 rounded-sm p-6 sm:p-8 shadow-sm space-y-5"
      noValidate
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="name"
            className="block text-xs font-semibold uppercase tracking-wider text-[#222222] mb-2"
          >
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your full name"
            className="w-full px-4 py-3 text-sm bg-[#F5F5F5] border border-transparent focus:border-[#C99A3B] focus:bg-white outline-none rounded-sm transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-wider text-[#222222] mb-2"
          >
            Phone / WhatsApp *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 98765 43210"
            className="w-full px-4 py-3 text-sm bg-[#F5F5F5] border border-transparent focus:border-[#C99A3B] focus:bg-white outline-none rounded-sm transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wider text-[#222222] mb-2"
          >
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
            className="w-full px-4 py-3 text-sm bg-[#F5F5F5] border border-transparent focus:border-[#C99A3B] focus:bg-white outline-none rounded-sm transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="location"
            className="block text-xs font-semibold uppercase tracking-wider text-[#222222] mb-2"
          >
            Project City / District *
          </label>
          <select
            id="location"
            name="location"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="w-full px-4 py-3 text-sm bg-[#F5F5F5] border border-transparent focus:border-[#C99A3B] focus:bg-white outline-none rounded-sm transition-colors"
          >
            {SITE_CONFIG.serviceLocations.map((city) => (
              <option key={city} value={city}>
                {city}, Tamil Nadu
              </option>
            ))}
            <option value="Other Tamil Nadu Location">
              Other Tamil Nadu Location
            </option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="service"
            className="block text-xs font-semibold uppercase tracking-wider text-[#222222] mb-2"
          >
            Service Required *
          </label>
          <select
            id="service"
            name="service"
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="w-full px-4 py-3 text-sm bg-[#F5F5F5] border border-transparent focus:border-[#C99A3B] focus:bg-white outline-none rounded-sm transition-colors"
          >
            <option value="Residential Interiors">Residential Interiors</option>
            <option value="Commercial Interiors">Commercial Interiors</option>
            <option value="Modular Kitchens">Modular Kitchens</option>
            <option value="3D Visualization">3D Visualization</option>
            <option value="Exterior Design">Exterior Design</option>
            <option value="Complete Turnkey Project">
              Complete Turnkey Project
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="budget"
            className="block text-xs font-semibold uppercase tracking-wider text-[#222222] mb-2"
          >
            Estimated Budget
          </label>
          <select
            id="budget"
            name="budget"
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            className="w-full px-4 py-3 text-sm bg-[#F5F5F5] border border-transparent focus:border-[#C99A3B] focus:bg-white outline-none rounded-sm transition-colors"
          >
            <option value="₹5L – ₹10L">₹5 Lakhs – ₹10 Lakhs</option>
            <option value="₹10L – ₹25L">₹10 Lakhs – ₹25 Lakhs</option>
            <option value="₹25L – ₹50L">₹25 Lakhs – ₹50 Lakhs</option>
            <option value="₹50L+">₹50 Lakhs &amp; Above</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-xs font-semibold uppercase tracking-wider text-[#222222] mb-2"
        >
          Project Details &amp; Area (sq.ft.) *
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us about your property type (villa, apartment, office), approximate square footage, and expected timeline..."
          className="w-full px-4 py-3 text-sm bg-[#F5F5F5] border border-transparent focus:border-[#C99A3B] focus:bg-white outline-none rounded-sm transition-colors resize-y"
        />
      </div>

      {status === "success" && (
        <div
          role="status"
          className="flex items-start gap-3 p-4 bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm rounded-sm"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
          <p>{feedback}</p>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 text-red-900 text-sm rounded-sm"
        >
          <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
          <p>{feedback}</p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#222222] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#C99A3B] disabled:opacity-60 transition-colors rounded-sm cursor-pointer"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Sending Enquiry...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Request Free Consultation</span>
            </>
          )}
        </button>

        <a
          href={getWhatsAppUrl(
            `Hello SPACE INTERIORS, I am interested in ${form.service} in ${form.location}.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#C99A3B] text-[#222222] text-xs font-semibold uppercase tracking-widest hover:bg-[#C99A3B] hover:text-white transition-colors rounded-sm"
        >
          <MessageCircle className="w-4 h-4 text-[#C99A3B]" />
          <span>Chat on WhatsApp</span>
        </a>
      </div>
    </form>
  );
}
