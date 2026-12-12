"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowRight, CircleCheck } from "lucide-react";
import { submitLead } from "@/lib/lead";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LeadForm() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!EMAIL.test(email.trim())) {
      setError("Enter a full email address, such as name@company.com.");
      return;
    }
    setError("");
    setStatus("sending");
    try {
      await submitLead(email.trim());
      setStatus("done");
    } catch {
      setStatus("idle");
      setError("Your request did not go through. Please try again.");
    }
  }

  return (
    <div className="mx-auto w-full max-w-lg">
      <div aria-live="polite">
        {status === "done" && (
          <p className="body-3 flex items-center justify-center gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-emerald-200">
            <CircleCheck aria-hidden className="size-6 shrink-0 text-emerald-400" />
            <span>Audit request received for {email.trim()}.</span>
          </p>
        )}
      </div>

      {status !== "done" && (
        <form
          onSubmit={onSubmit}
          noValidate
          className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-slate-900/50 p-2 backdrop-blur-xl sm:flex-row"
        >
          <label htmlFor={id} className="sr-only">Work email</label>
          <input
            id={id}
            type="email"
            name="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your work email..."
            aria-invalid={!!error}
            aria-describedby={error ? `${id}-error` : undefined}
            className="body-3 min-w-0 flex-1 rounded-lg bg-transparent px-3 py-2 text-white placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-cyan-400"
          />
          <button
            type="submit"
            disabled={status === "sending"}
            className="interactive button-md group flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-emerald-400 to-cyan-400 px-3 py-2 text-slate-950 hover:-translate-y-0.5 disabled:opacity-60"
          >
            {status === "sending" ? "Sending" : "Get Free AI Audit"}
            <ArrowRight aria-hidden className="size-4 transition-transform duration-300 ease-base group-hover:translate-x-1" />
          </button>
        </form>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="body-6 mt-2 text-rose-300">{error}</p>
      )}
    </div>
  );
}
