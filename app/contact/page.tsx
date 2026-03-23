"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, Calendar } from "lucide-react";

// ── Page Hero ─────────────────────────────────────────────────────────────────

function PageHero() {
  return (
    <section className="relative bg-ink pt-36 pb-16 px-6 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full bg-purple/8 blur-[140px]" />
      </div>
      <div className="relative max-w-4xl mx-auto text-center">
        <p className="text-gold text-xs font-semibold uppercase tracking-[0.22em] mb-4">
          Get in Touch
        </p>
        <h1 className="text-5xl md:text-6xl font-bold text-offwhite leading-tight tracking-tight mb-6">
          Start With a
          <br />
          <em className="not-italic text-purple">Free Call.</em>
        </h1>
        <p className="text-offwhite/60 text-xl leading-relaxed max-w-xl mx-auto">
          We don&apos;t sell programs on the first call.
          <br />
          We listen, ask questions, and help you determine
          <br />
          if this is the right fit.
        </p>
      </div>
    </section>
  );
}

// ── Contact Form ──────────────────────────────────────────────────────────────

function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    organization: "",
    role: "",
    sector: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Connect to form submission service (e.g., Formspree, Resend, etc.)
    setSubmitted(true);
  };

  return (
    <section id="form" className="bg-offwhite py-24 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-start">
        {/* Left: Info */}
        <div>
          <p className="text-purple text-xs font-semibold uppercase tracking-[0.22em] mb-5">
            Free Consultation
          </p>
          <h2 className="text-4xl font-bold text-ink leading-tight tracking-tight mb-5">
            Start With a Free Call.
          </h2>
          <p className="text-charcoal text-lg leading-relaxed mb-8">
            We don&apos;t sell programs on the first call. We listen, ask
            questions, and help you figure out whether Amplify Voices is the
            right fit for your team.
          </p>

          <div className="space-y-5 mb-10">
            {[
              "No pressure, no pitch — just a real conversation",
              "Clear understanding of your communication gaps",
              "Direction on next steps, whatever they are",
            ].map((text) => (
              <div key={text} className="flex items-start gap-3">
                <CheckCircle2
                  size={18}
                  className="text-purple shrink-0 mt-0.5"
                />
                <p className="text-charcoal text-sm leading-relaxed">{text}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4 border-t border-charcoal/10 pt-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-charcoal/40">
              Availability
            </p>
            <div className="flex items-center gap-3 text-charcoal text-sm">
              <Calendar size={16} className="text-purple shrink-0" />
              <span>Mon–Fri, by appointment</span>
            </div>
            <div className="flex items-center gap-3 text-charcoal text-sm">
              <Mail size={16} className="text-purple shrink-0" />
              <span>[Email address will be placed here]</span>
            </div>
          </div>
        </div>

        {/* Right: Form */}
        <div className="bg-white/70 border border-charcoal/10 rounded-2xl p-8">
          {submitted ? (
            <div className="min-h-[460px] flex flex-col items-center justify-center text-center">
              <div className="w-14 h-14 rounded-full bg-purple/10 flex items-center justify-center mb-5">
                <CheckCircle2 size={28} className="text-purple" />
              </div>
              <h3 className="text-2xl font-bold text-ink mb-3">
                Message Received.
              </h3>
              <p className="text-charcoal leading-relaxed max-w-sm">
                Thank you for reaching out. We&apos;ll review your message and
                be in touch within 1–2 business days.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-charcoal/60 uppercase tracking-wide mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="w-full bg-white border border-charcoal/15 rounded-xl px-4 py-3 text-ink text-sm placeholder:text-charcoal/30 focus:outline-none focus:border-purple transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-charcoal/60 uppercase tracking-wide mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="w-full bg-white border border-charcoal/15 rounded-xl px-4 py-3 text-ink text-sm placeholder:text-charcoal/30 focus:outline-none focus:border-purple transition-colors"
                    placeholder="you@organization.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-charcoal/60 uppercase tracking-wide mb-2">
                    Organization
                  </label>
                  <input
                    type="text"
                    name="organization"
                    value={form.organization}
                    onChange={handleChange}
                    className="w-full bg-white border border-charcoal/15 rounded-xl px-4 py-3 text-ink text-sm placeholder:text-charcoal/30 focus:outline-none focus:border-purple transition-colors"
                    placeholder="Your organization"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-charcoal/60 uppercase tracking-wide mb-2">
                    Your Role
                  </label>
                  <input
                    type="text"
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    className="w-full bg-white border border-charcoal/15 rounded-xl px-4 py-3 text-ink text-sm placeholder:text-charcoal/30 focus:outline-none focus:border-purple transition-colors"
                    placeholder="Title or role"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-charcoal/60 uppercase tracking-wide mb-2">
                  Sector
                </label>
                <select
                  name="sector"
                  value={form.sector}
                  onChange={handleChange}
                  className="w-full bg-white border border-charcoal/15 rounded-xl px-4 py-3 text-ink text-sm focus:outline-none focus:border-purple transition-colors appearance-none"
                >
                  <option value="" disabled>
                    Select your sector
                  </option>
                  <option value="corporate">Corporate</option>
                  <option value="municipal">Municipal / Frontline</option>
                  <option value="athletic">Athletic / Performance</option>
                  <option value="workforce">Workforce Development</option>
                  <option value="community">Community Organization</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-charcoal/60 uppercase tracking-wide mb-2">
                  How Can We Help? *
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full bg-white border border-charcoal/15 rounded-xl px-4 py-3 text-ink text-sm placeholder:text-charcoal/30 focus:outline-none focus:border-purple transition-colors resize-none"
                  placeholder="Tell us about your team, your goals, and what you're looking for..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-purple text-white font-semibold py-4 rounded-xl text-sm hover:bg-purple-dark transition-colors flex items-center justify-center gap-2 group"
              >
                Submit Inquiry
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

// ── Book a Call ───────────────────────────────────────────────────────────────

function BookACall() {
  return (
    <section className="bg-ink py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-gold text-xs font-semibold uppercase tracking-[0.22em] mb-4">
          Book a Free Call
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-offwhite leading-tight tracking-tight mb-5">
          Prefer to Talk First?
        </h2>
        <p className="text-offwhite/60 text-lg max-w-xl mx-auto mb-10">
          Schedule a free 30-minute consultation directly. No prep required —
          just come with your challenges and questions.
        </p>
        <div className="border border-white/10 bg-smoke rounded-2xl p-10 max-w-md mx-auto">
          <div className="w-14 h-14 rounded-2xl bg-purple/15 flex items-center justify-center mx-auto mb-5">
            <Calendar size={26} className="text-purple" />
          </div>
          <h3 className="text-offwhite font-bold text-lg mb-2">
            30-Min Free Consultation
          </h3>
          <p className="text-offwhite/50 text-sm mb-6 leading-relaxed">
            Walk away with clarity on your team&apos;s communication gaps and
            how Amplify Voices can address them.
          </p>
          <div className="bg-ink border border-white/10 rounded-xl h-16 flex items-center justify-center mb-6">
            <p className="text-offwhite/25 text-xs font-medium">
              [Calendar booking widget will be placed here]
            </p>
          </div>
          <p className="text-offwhite/30 text-xs">
            Available Mon–Fri. Free, no commitment.
          </p>
        </div>
      </div>
    </section>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function ContactPage() {
  return (
    <>
      <PageHero />
      <ContactSection />
      <BookACall />
    </>
  );
}
