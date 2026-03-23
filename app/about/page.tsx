import Link from "next/link";
import { ArrowRight } from "lucide-react";

// ── Page Hero ─────────────────────────────────────────────────────────────────

function PageHero() {
  return (
    <section className="relative bg-ink pt-36 pb-20 px-6 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-[-20%] right-[-5%] w-[600px] h-[600px] rounded-full bg-purple/8 blur-[140px]" />
      </div>
      <div className="relative max-w-4xl mx-auto">
        <p className="text-gold text-xs font-semibold uppercase tracking-[0.22em] mb-4">
          About Amplify Voices
        </p>
        <h1 className="text-5xl md:text-6xl font-bold text-offwhite leading-tight tracking-tight mb-6">
          Built on the Belief That
          <br />
          Communication Is the
          <br />
          <em className="not-italic text-purple">Core of Leadership.</em>
        </h1>
        <p className="text-offwhite/60 text-xl leading-relaxed max-w-2xl">
          This is not a productivity hack or a communication seminar. This is a
          system for developing leaders who know how to connect, confront, and
          inspire — in applied environments, under sustained pressure.
        </p>
      </div>
    </section>
  );
}

// ── Philosophy ────────────────────────────────────────────────────────────────

function Philosophy() {
  return (
    <section className="bg-offwhite py-24 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-purple text-xs font-semibold uppercase tracking-[0.22em] mb-4">
            Our Philosophy
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-ink leading-tight tracking-tight mb-6">
            Communication Isn&apos;t a Soft Skill.
            <br />
            It&apos;s the Foundation.
          </h2>
          <p className="text-charcoal text-lg leading-relaxed mb-5">
            Every organizational breakdown we&apos;ve witnessed — team
            dysfunction, failed initiatives, lost talent — traces back to a
            communication failure at its root.
          </p>
          <p className="text-charcoal text-lg leading-relaxed mb-5">
            Leaders who can communicate with clarity and emotional intelligence
            don&apos;t just perform better. They reshape environments.
          </p>
          <p className="text-charcoal text-lg leading-relaxed">
            That belief is the foundation of everything we build at Amplify
            Voices.
          </p>
        </div>
        <div className="border border-charcoal/10 rounded-2xl h-80 flex items-center justify-center bg-white/50">
          <p className="text-charcoal/25 text-sm font-medium text-center px-8">
            [Professional photo placeholder]
          </p>
        </div>
      </div>
    </section>
  );
}

// ── Org Failure ───────────────────────────────────────────────────────────────

function OrgFailure() {
  return (
    <section className="bg-smoke py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-gold text-xs font-semibold uppercase tracking-[0.22em] mb-4">
          The Root Cause
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-offwhite leading-tight tracking-tight mb-6">
          Most organizations don&apos;t fail because of strategy.
          <br />
          <em className="not-italic text-purple">
            They fail because of communication.
          </em>
        </h2>
        <p className="text-offwhite/60 text-lg leading-relaxed max-w-2xl mx-auto">
          Misalignment, hesitation, tension, and avoidance aren&apos;t
          personality issues. They&apos;re communication breakdowns. And until
          communication changes, leadership doesn&apos;t.
        </p>
      </div>
    </section>
  );
}

// ── Communication = Leadership ────────────────────────────────────────────────

function CommIsLeadership() {
  const reasons = [
    {
      title: "It Creates Clarity",
      body: "Confusion in organizations is almost always a communication problem in disguise. Leaders who communicate well eliminate ambiguity and create forward motion.",
    },
    {
      title: "It Builds Trust",
      body: "Trust isn't built through authority. It's built through consistency, transparency, and the willingness to have honest conversations.",
    },
    {
      title: "It Drives Culture",
      body: "Culture is not a value on a wall. It's the sum of daily interactions. Leaders who communicate intentionally shape what their organizations become.",
    },
  ];

  return (
    <section className="bg-ink py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14">
          <p className="text-gold text-xs font-semibold uppercase tracking-[0.22em] mb-4">
            Why Communication = Leadership
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-offwhite leading-tight tracking-tight">
            Every Leadership Problem
            <br />
            Is a Communication Problem.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {reasons.map((r) => (
            <div
              key={r.title}
              className="bg-smoke border border-white/10 rounded-2xl p-7"
            >
              <h3 className="text-offwhite font-bold text-lg mb-3">{r.title}</h3>
              <p className="text-offwhite/60 text-sm leading-relaxed">{r.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── EQ Approach ───────────────────────────────────────────────────────────────

function EQApproach() {
  return (
    <section className="bg-smoke py-24 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="border border-white/10 rounded-2xl h-72 flex items-center justify-center bg-ink">
          <p className="text-offwhite/25 text-sm font-medium text-center px-8">
            [Program overview photo placeholder]
          </p>
        </div>
        <div>
          <p className="text-gold text-xs font-semibold uppercase tracking-[0.22em] mb-4">
            Emotional Intelligence Approach
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-offwhite leading-tight tracking-tight mb-6">
            EQ Isn&apos;t a Trait.
            <br />
            It&apos;s a Practice.
          </h2>
          <p className="text-offwhite/60 text-lg leading-relaxed mb-5">
            Most people treat emotional intelligence as something you either
            have or you don&apos;t. We treat it as a skill — one that can be
            developed through deliberate practice and measurable feedback.
          </p>
          <p className="text-offwhite/60 text-lg leading-relaxed mb-5">
            Every session in our programs is designed to surface emotional
            patterns, challenge default responses, and build new capacity in
            applied scenarios.
          </p>
          <p className="text-offwhite/60 text-lg leading-relaxed">
            The goal is not self-awareness for its own sake. The goal is more
            effective leadership — in the room, in the moment, under pressure.
          </p>
        </div>
      </div>
    </section>
  );
}

// ── Why Practice > Theory ─────────────────────────────────────────────────────

function WhyPractice() {
  const contrasts = [
    {
      theory: "Frameworks and models",
      practice: "Applied in facilitated scenarios",
    },
    {
      theory: "Passive listening",
      practice: "Active practice every session",
    },
    {
      theory: "One-time training days",
      practice: "10-week structured arc",
    },
    {
      theory: "Surface-level insight",
      practice: "Measurable behavior change",
    },
    {
      theory: "Individual awareness only",
      practice: "Team communication dynamics",
    },
  ];

  return (
    <section className="bg-offwhite py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-xl mb-14">
          <p className="text-purple text-xs font-semibold uppercase tracking-[0.22em] mb-4">
            Why Practice Beats Theory
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-ink leading-tight tracking-tight">
            Knowledge Doesn&apos;t Change Behavior.
            <br />
            Practice Does.
          </h2>
        </div>

        <div className="overflow-hidden rounded-2xl border border-charcoal/10">
          <div className="grid grid-cols-2 bg-charcoal/8 border-b border-charcoal/10">
            <div className="px-6 py-3 text-xs font-semibold uppercase tracking-widest text-charcoal/50">
              Traditional Approach
            </div>
            <div className="px-6 py-3 text-xs font-semibold uppercase tracking-widest text-purple border-l border-charcoal/10">
              Amplify Voices
            </div>
          </div>
          {contrasts.map((row, i) => (
            <div
              key={i}
              className={`grid grid-cols-2 ${
                i % 2 === 0 ? "bg-white/60" : "bg-white/30"
              }`}
            >
              <div className="px-6 py-4 text-charcoal/60 text-sm border-b border-charcoal/8">
                {row.theory}
              </div>
              <div className="px-6 py-4 text-ink font-medium text-sm border-l border-charcoal/10 border-b border-charcoal/8">
                {row.practice}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── About CTA ─────────────────────────────────────────────────────────────────

function AboutCTA() {
  return (
    <section className="bg-purple py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight mb-5">
          Experience the Difference.
        </h2>
        <p className="text-white/70 text-lg max-w-xl mx-auto mb-10">
          Book a free consultation and learn how Amplify Voices can develop the
          leaders in your organization.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact"
            className="bg-white text-purple font-semibold px-8 py-4 rounded-xl text-base hover:bg-offwhite transition-colors flex items-center gap-2 group"
          >
            Book a Free Call
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
          <Link
            href="/contact"
            className="border-2 border-white/50 text-white font-semibold px-8 py-4 rounded-xl text-base hover:bg-white/10 hover:border-white transition-all"
          >
            Free Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <>
      <PageHero />
      <Philosophy />
      <OrgFailure />
      <CommIsLeadership />
      <EQApproach />
      <WhyPractice />
      <AboutCTA />
    </>
  );
}
