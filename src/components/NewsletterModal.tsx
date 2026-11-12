"use client";

import { useState } from "react";
import { Mail, CheckCircle2, Sparkles, X, ArrowRight, ShieldCheck } from "lucide-react";

interface NewsletterModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCorner?: string;
}

export default function NewsletterModal({
  isOpen,
  onClose,
  defaultCorner = "food",
}: NewsletterModalProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, corner: defaultCorner, source: "modal" }),
      });
      const data = await res.json();
      if (data.ok) {
        setStatus("success");
        setMessage(data.message || "Subscribed successfully!");
      } else {
        setStatus("error");
        setMessage(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Failed to connect. Please try again later.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-[#FFF9F2] p-7 text-[#171412] shadow-2xl border border-[#EADFD4]">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-stone-400 hover:bg-stone-200/60 hover:text-stone-700 transition"
          aria-label="Close newsletter modal"
        >
          <X size={18} />
        </button>

        {status === "success" ? (
          <div className="py-6 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
              <CheckCircle2 size={32} />
            </div>
            <h3 className="text-2xl font-black tracking-tight text-stone-900">
              You&apos;re in the Club!
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed max-w-xs mx-auto">
              {message} Check your inbox every Thursday for 3-minute kitchen breakdowns &amp; local substitute guides.
            </p>
            <button
              onClick={onClose}
              className="mt-2 w-full rounded-2xl bg-[#171412] py-3 text-sm font-bold text-white transition hover:bg-stone-800"
            >
              Back to Exploring
            </button>
          </div>
        ) : (
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E03E26]/10 px-3 py-1 text-xs font-bold text-[#E03E26] mb-3">
              <Sparkles size={14} /> K-SCENE WEEKLY DISPATCH
            </div>

            <h2 className="text-2xl font-black tracking-tight leading-tight text-stone-900">
              Never get stuck on an ingredient again.
            </h2>
            <p className="mt-2 text-xs text-stone-600 leading-relaxed">
              Get our curated 3-minute Korean recipe cards, Western supermarket substitute cheatsheets, and honest heat ratings. Zero spam, 1 email per week.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3">
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 text-stone-400" size={18} />
                <input
                  type="email"
                  required
                  placeholder="Enter your email (e.g. sarah@gmail.com)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-2xl border border-stone-300 bg-white py-3 pl-10 pr-4 text-sm text-stone-900 placeholder-stone-400 outline-none focus:border-[#E03E26] focus:ring-2 focus:ring-[#E03E26]/20 transition"
                />
              </div>

              {status === "error" && (
                <p className="text-xs font-medium text-red-600">{message}</p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full flex items-center justify-center gap-2 rounded-2xl bg-[#E03E26] py-3 text-sm font-bold text-white shadow-lg shadow-[#E03E26]/25 transition active:scale-[0.98] hover:bg-[#d0351e] disabled:opacity-50"
              >
                {status === "loading" ? "Joining…" : "Get Free Cheatsheets"}
                <ArrowRight size={16} />
              </button>
            </form>

            <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-stone-500">
              <ShieldCheck size={14} className="text-emerald-600" />
              <span>Free forever · Unsubscribe anytime with 1 click</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
