import Link from "next/link";
import { ArrowRight, CheckCircle2, Users, Building2, Trophy, Handshake } from "lucide-react";

// ── Shared helpers ───────────────────────────────────────────────────────────

function SectionLabel({
  children,
  dark = true,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <p
      className={`text-xs font-semibold uppercase tracking-[0.22em] mb-4 ${
        dark ? "text-gold" : "text-purple"
      }`}
    >
      {children}
    </p>
  );
}

// ── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-ink pt-16">
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden
      >
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[1000px] h-[700px] rounded-full bg-purple/10 blur-[160px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-3 mb-8">
          <span className="h-px w-8 bg-gold" aria-hidden />
          <p className="text-gold text-xs font-semibold uppercase tracking-[0.25em]">
            Where Communication Becomes Leadership
          </p>
          <span className="h-px w-8 bg-gold" aria-hidden />
        </div>

        <h1 className="text-6xl sm:text-7xl lg:text-[86px] font-bold text-offwhite leading-[0.92] tracking-tight mb-7">
          Leadership Starts
          <br />
          With How You
          <br />
          <em className="not-italic text-purple">Communicate.</em>
        </h1>

        <p className="text-lg md:text-xl text-offwhite/60 max-w-2xl mx-auto mb-10 leading-relaxed">
          A leadership development experience that transforms how individuals
          and teams communicate, lead, and show up under pressure.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact"
            className="bg-purple text-white font-semibold px-8 py-4 rounded-xl text-base hover:bg-purple-dark transition-colors flex items-center gap-2 group"
          >
            Book a Free Call
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
          <Link
            href="/programs"
            className="border border-offwhite/25 text-offwhite font-semibold px-8 py-4 rounded-xl text-base hover:bg-white/5 hover:border-offwhite/50 transition-all"
          >
            Explore Programs
          </Link>
        </div>
      </div>
    </section>
  );
}

// ── Comm Problem ──────────────────────────────────────────────────────────────

function CommProblem() {
  return (
    <section className="bg-smoke py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-offwhite leading-tight tracking-tight mb-6">
          You don&apos;t have a leadership problem.
          <br />
          <em className="not-italic text-purple">
            You have a communication problem.
          </em>
        </h2>
        <p className="text-offwhite/60 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
          Conversations break down. Tension builds. Decisions stall. Not
          because people lack intelligence — but because they lack the ability
          to communicate clearly under pressure.
        </p>
      </div>
    </section>
  );
}

// ── What We Are ──────────────────────────────────────────────────────────────

function WhatWeAre() {
  const pillars = [
    {
      title: "Communication-First Leadership",
      body: "Every leadership gap we've encountered traces back to communication. We make that the core of the work — not a sidebar.",
    },
    {
      title: "Emotional Intelligence in Practice",
      body: "EQ is not a personality trait. It's a skill — built through applied practice, structured reflection, and measurable progress.",
    },
    {
      title: "Measurable Behavior Change",
      body: "Not insight. Not awareness. Observable, sustained change in how leaders communicate and show up under pressure.",
    },
  ];

  return (
    <section className="bg-offwhite py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14">
          <SectionLabel dark={false}>About Amplify Voices</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-bold text-ink leading-tight tracking-tight mb-5">
            A Leadership Development System
            <br />
            Built on Communication
          </h2>
          <p className="text-charcoal text-lg leading-relaxed">
            We work with leaders, teams, and organizations to develop the core
            skill most programs overlook — how to communicate with clarity,
            presence, and emotional intelligence.
          </p>
          <p className="text-charcoal text-lg leading-relaxed mt-3">
            This is not a seminar. This is not passive learning. This is a
            structured, facilitated experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="bg-white/60 border border-charcoal/10 rounded-2xl p-7"
            >
              <h3 className="text-ink font-bold text-lg mb-3">{p.title}</h3>
              <p className="text-charcoal text-sm leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── The Problem ──────────────────────────────────────────────────────────────

function TheProblem() {
  const points = [
    "Communication breakdowns that quietly erode trust and alignment.",
    "Leadership styles that create friction instead of clarity.",
    "Avoidance disguised as professionalism — until it isn't.",
  ];

  return (
    <section className="bg-ink py-24 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <SectionLabel>The Challenge</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-bold text-offwhite leading-tight tracking-tight mb-6">
            Most Leadership Training
            <br />
            Doesn&apos;t Change Behavior.
          </h2>
          <p className="text-offwhite/60 text-lg leading-relaxed mb-5">
            Organizations invest. Teams attend. Workbooks get filed away. Six
            months later, the same breakdowns happen — just with fancier
            language.
          </p>
          <p className="text-offwhite/60 text-lg leading-relaxed">
            The gap isn&apos;t knowledge. It&apos;s the inability to
            communicate clearly under pressure. And that doesn&apos;t change
            without practice.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {points.map((point, i) => (
            <div
              key={i}
              className="flex gap-4 items-start bg-smoke border border-white/10 rounded-2xl p-6"
            >
              <span className="w-7 h-7 rounded-full bg-purple/15 border border-purple/30 text-purple text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                {i + 1}
              </span>
              <p className="text-offwhite/80 text-base leading-relaxed">
                {point}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Why Different ─────────────────────────────────────────────────────────────

function WhyDifferent() {
  const diffs = [
    {
      title: "Real-Time Practice",
      body: "Not theory. Not roleplay theater. Applied, facilitated conversations with observable outcomes and structured feedback.",
    },
    {
      title: "Facilitated, Not Lectured",
      body: "Every session is led, not presented. Participants do the work. That's where change happens.",
    },
    {
      title: "Applied Emotional Intelligence",
      body: "EQ isn't a concept here. It's practiced in every scenario, session, and interaction across the program.",
    },
    {
      title: "Safe but Structured",
      body: "Psychological safety without comfort zones. Growth lives at the edge — and we build the structure to get you there.",
    },
  ];

  return (
    <section className="bg-smoke py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14">
          <SectionLabel>The Difference</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-bold text-offwhite leading-tight tracking-tight">
            We Build Capacity
            <br />
            Through Experience.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {diffs.map((d) => (
            <div
              key={d.title}
              className="bg-ink border border-white/10 rounded-2xl p-8 hover:border-purple/40 transition-colors"
            >
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle2 size={20} className="text-purple shrink-0" />
                <h3 className="text-offwhite font-bold text-lg">{d.title}</h3>
              </div>
              <p className="text-offwhite/60 text-sm leading-relaxed">{d.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Core Offer ────────────────────────────────────────────────────────────────

function CoreOffer() {
  const details = [
    "10 structured weeks of facilitated group sessions",
    "Applied EQ frameworks practiced in every facilitated session",
    "Experiential learning designed for observable, sustained behavior change",
    "Outcomes tracked and measured across the full program",
    "Delivered for teams, organizations, or mixed cohorts",
  ];

  return (
    <section className="bg-ink py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionLabel>Featured Program</SectionLabel>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <div className="inline-block bg-purple/15 border border-purple/30 text-purple text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-5">
              Not a Course
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-offwhite leading-tight tracking-tight mb-5">
              10-Week Leadership Through
              <br />
              Emotional Intelligence
            </h2>
            <p className="text-offwhite/60 text-lg leading-relaxed mb-8">
              A structured, facilitated 10-week program built for measurable,
              observable change — in how your people lead, communicate, and
              perform under pressure.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="bg-purple text-white font-semibold px-7 py-3.5 rounded-xl text-sm hover:bg-purple-dark transition-colors flex items-center gap-2 group"
              >
                Book a Free Call
                <ArrowRight
                  size={15}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
              <Link
                href="/contact"
                className="border border-offwhite/30 text-offwhite font-semibold px-7 py-3.5 rounded-xl text-sm hover:bg-white/5 transition-colors"
              >
                Free Consultation
              </Link>
            </div>
          </div>

          <div className="bg-smoke border border-white/10 rounded-2xl p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-6">
              What&apos;s Included
            </p>
            <ul className="space-y-4">
              {details.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={18}
                    className="text-purple shrink-0 mt-0.5"
                  />
                  <span className="text-offwhite/80 text-sm leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="text-xs text-offwhite/40 mb-1">Investment</p>
              <p className="text-offwhite font-semibold">
                Custom quote based on your team
              </p>
              <p className="text-offwhite/40 text-xs mt-1">
                Start with a free consultation
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 border border-white/10 rounded-2xl h-64 flex items-center justify-center bg-smoke">
          <p className="text-offwhite/25 text-sm font-medium">
            [Program overview video will be placed here]
          </p>
        </div>
      </div>
    </section>
  );
}

// ── Who It's For ─────────────────────────────────────────────────────────────

function WhoItsFor() {
  const sectors = [
    {
      icon: Building2,
      title: "Corporate Teams",
      body: "High-performing teams that need to communicate with precision under pressure, across hierarchy, and through change.",
    },
    {
      icon: Users,
      title: "Municipal & Frontline",
      body: "Public servants and frontline workers who lead through complexity, bureaucratic friction, and public-facing pressure.",
    },
    {
      icon: Trophy,
      title: "Athletic & Performance",
      body: "Athletes and coaches building leadership and communication that translates both on and off the field.",
    },
    {
      icon: Handshake,
      title: "Community Organizations",
      body: "Nonprofits and civic groups developing voice, collective vision, and sustained leadership capacity from within.",
    },
  ];

  return (
    <section className="bg-offwhite py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-xl mb-14">
          <SectionLabel dark={false}>Who We Serve</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-bold text-ink leading-tight tracking-tight">
            Built for Leaders
            <br />
            Across Every Sector
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {sectors.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="bg-white/70 border border-charcoal/10 rounded-2xl p-7"
            >
              <div className="w-11 h-11 rounded-xl bg-purple/10 flex items-center justify-center mb-5">
                <Icon size={22} className="text-purple" />
              </div>
              <h3 className="text-ink font-bold text-base mb-2">{title}</h3>
              <p className="text-charcoal text-sm leading-relaxed">{body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/who-we-serve"
            className="inline-flex items-center gap-2 text-sm font-semibold text-purple hover:text-purple-dark transition-colors group"
          >
            See how we work with each sector
            <ArrowRight
              size={15}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

// ── How It Works ─────────────────────────────────────────────────────────────

function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Discovery Call",
      body: "We learn about your team, your culture, and your goals. No cookie-cutter programs.",
    },
    {
      number: "02",
      title: "Assessment & Alignment",
      body: "We identify communication patterns and leadership gaps, then design the experience around your context.",
    },
    {
      number: "03",
      title: "Facilitated Sessions",
      body: "Weekly group experiences designed for active practice — not passive listening.",
    },
    {
      number: "04",
      title: "Applied Scenarios",
      body: "Skills are tested in structured, facilitated scenarios that mirror situations your team faces.",
    },
    {
      number: "05",
      title: "Integration & Outcomes",
      body: "Behavior change is tracked, reinforced, and measured across the full 10-week arc.",
    },
  ];

  return (
    <section className="bg-smoke py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-xl mb-14">
          <SectionLabel>The Process</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-bold text-offwhite leading-tight tracking-tight">
            From Assessment to Application
            <br />
            in 10 Weeks
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className="bg-ink border border-white/10 rounded-2xl p-6 relative"
            >
              <p className="text-5xl font-bold text-white/5 mb-4 leading-none select-none">
                {step.number}
              </p>
              <h3 className="text-offwhite font-bold text-sm mb-2">
                {step.title}
              </h3>
              <p className="text-offwhite/50 text-xs leading-relaxed">
                {step.body}
              </p>
              {i < steps.length - 1 && (
                <div
                  className="hidden md:block absolute -right-2.5 top-1/2 -translate-y-1/2 z-10"
                  aria-hidden
                >
                  <ArrowRight size={14} className="text-offwhite/20" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Testimonials ─────────────────────────────────────────────────────────────

function Testimonials() {
  return (
    <section className="bg-ink py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionLabel>What People Are Saying</SectionLabel>
        <h2 className="text-4xl font-bold text-offwhite mb-10 tracking-tight">
          Results That Speak.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-smoke border border-white/10 rounded-2xl p-7 flex flex-col gap-5"
            >
              {/* Star rating */}
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <span
                    key={s}
                    className="text-gold/40 text-base leading-none"
                    aria-hidden
                  >
                    ★
                  </span>
                ))}
              </div>
              {/* Quote */}
              <p className="text-offwhite/25 text-sm leading-relaxed flex-1 italic">
                [Client testimonial will be placed here]
              </p>
              {/* Attribution */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <div className="w-10 h-10 rounded-full bg-purple/15 border border-purple/25 flex items-center justify-center shrink-0">
                  <span className="text-purple/40 text-xs font-bold">[A]</span>
                </div>
                <div>
                  <p className="text-offwhite/30 text-sm font-semibold">
                    [Client Name]
                  </p>
                  <p className="text-offwhite/20 text-xs">[Role, Organization]</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CTA ──────────────────────────────────────────────────────────────────────

function CTASection() {
  return (
    <section className="bg-purple py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight mb-5">
          Ready to Lead Differently?
        </h2>
        <p className="text-white/70 text-lg leading-relaxed max-w-xl mx-auto mb-10">
          Start with a free consultation. We&apos;ll understand your team,
          assess your needs, and show you exactly what&apos;s possible.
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

export default function HomePage() {
  return (
    <>
      <Hero />
      <CommProblem />
      <WhatWeAre />
      <TheProblem />
      <WhyDifferent />
      <CoreOffer />
      <WhoItsFor />
      <HowItWorks />
      <Testimonials />
      <CTASection />
    </>
  );
}
