import Link from "next/link";
import { ArrowRight, CheckCircle2, Users, Clock, Target, BarChart2 } from "lucide-react";

// ── Page Hero ─────────────────────────────────────────────────────────────────

function PageHero() {
  return (
    <section className="relative bg-ink pt-36 pb-20 px-6 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-[-15%] left-1/4 w-[700px] h-[500px] rounded-full bg-purple/8 blur-[140px]" />
      </div>
      <div className="relative max-w-4xl mx-auto">
        <p className="text-gold text-xs font-semibold uppercase tracking-[0.22em] mb-4">
          Programs &amp; Services
        </p>
        <h1 className="text-5xl md:text-6xl font-bold text-offwhite leading-tight tracking-tight mb-6">
          Leadership Development
          <br />
          That Shows Up in
          <br />
          <em className="not-italic text-purple">Real Moments.</em>
        </h1>
        <p className="text-offwhite/60 text-xl leading-relaxed max-w-2xl">
          Most programs teach leadership.
          <br />
          We put leaders in situations where they have to use it —
          <br />
          in real time, under pressure, without over-preparation.
        </p>
      </div>
    </section>
  );
}

// ── Featured Program ──────────────────────────────────────────────────────────

function FeaturedProgram() {
  const outcomes = [
    "Leaders communicate clearly under pressure",
    "Leaders regulate their responses instead of reacting",
    "Teams navigate difficult conversations without avoidance",
    "Each participant understands their own communication patterns",
    "Measurable shifts in team communication and alignment",
    "Applied EQ that shows up in daily leadership decisions",
  ];

  const deliveryDetails = [
    { icon: Clock, label: "Duration", value: "10 weeks, structured" },
    { icon: Users, label: "Format", value: "Facilitated group sessions" },
    { icon: Target, label: "Focus", value: "Practice-based, experiential" },
    { icon: BarChart2, label: "Outcomes", value: "Measured and tracked" },
  ];

  return (
    <section className="bg-offwhite py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="inline-block bg-purple/10 border border-purple/20 text-purple text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-6">
          Primary Program
        </div>

        <div className="grid md:grid-cols-2 gap-14 items-start mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-ink leading-tight tracking-tight mb-5">
              10-Week Leadership Through
              <br />
              Emotional Intelligence
            </h2>
            <p className="text-charcoal text-lg leading-relaxed mb-2">
              This is not a course.
            </p>
            <p className="text-charcoal text-lg leading-relaxed mb-5">
              This is not a workshop.
            </p>
            <p className="text-charcoal text-lg leading-relaxed mb-5">
              This is a structured, facilitated experience designed to change
              how individuals communicate, respond, and lead — especially
              under pressure.
            </p>
            <p className="text-charcoal text-lg leading-relaxed mb-8">
              Every week builds on the last. Every session is active. Every
              outcome is measurable.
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
                className="border border-charcoal/25 text-charcoal font-semibold px-7 py-3.5 rounded-xl text-sm hover:bg-black/5 transition-colors"
              >
                Free Consultation
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            {deliveryDetails.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-center gap-4 bg-white/70 border border-charcoal/10 rounded-xl p-5"
              >
                <div className="w-10 h-10 rounded-lg bg-purple/10 flex items-center justify-center shrink-0">
                  <Icon size={18} className="text-purple" />
                </div>
                <div>
                  <p className="text-xs text-charcoal/50 font-medium">{label}</p>
                  <p className="text-ink font-semibold text-sm">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Outcomes */}
        <div className="bg-white/70 border border-charcoal/10 rounded-2xl p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-purple mb-6">
            Program Outcomes
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {outcomes.map((o) => (
              <div key={o} className="flex items-start gap-3">
                <CheckCircle2 size={17} className="text-purple shrink-0 mt-0.5" />
                <p className="text-charcoal text-sm leading-relaxed">{o}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Week by Week ──────────────────────────────────────────────────────────────

function WeekByWeek() {
  const weeks = [
    {
      range: "Weeks 1–2",
      title: "Foundation & Self-Awareness",
      body: "Establish baseline communication patterns and EQ self-assessment. Participants identify their default styles and how they show up under stress.",
    },
    {
      range: "Weeks 3–4",
      title: "Emotional Intelligence Applied",
      body: "Move from awareness to application. Practice self-regulation, empathy, and emotional reading in facilitated group scenarios.",
    },
    {
      range: "Weeks 5–6",
      title: "Communication Under Pressure",
      body: "High-stakes facilitated conversations. Applied scenarios. Structured feedback. This is where the work intensifies.",
    },
    {
      range: "Weeks 7–8",
      title: "Leading Difficult Conversations",
      body: "Address avoidance, conflict, and misalignment through structured practice. Build the capacity to stay present when it matters most.",
    },
    {
      range: "Weeks 9–10",
      title: "Integration & Sustained Change",
      body: "Bring it all together. Reinforce behavior change, establish accountability, and create a personal leadership communication plan.",
    },
  ];

  return (
    <section className="bg-ink py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-xl mb-14">
          <p className="text-gold text-xs font-semibold uppercase tracking-[0.22em] mb-4">
            Program Arc
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-offwhite leading-tight tracking-tight">
            The 10-Week Journey
          </h2>
        </div>

        <div className="space-y-4">
          {weeks.map((w, i) => (
            <div
              key={i}
              className="grid md:grid-cols-[180px_1fr] gap-6 bg-smoke border border-white/10 rounded-2xl p-7 items-start"
            >
              <div>
                <p className="text-purple text-xs font-bold uppercase tracking-wider mb-1">
                  {w.range}
                </p>
                <h3 className="text-offwhite font-bold text-base leading-snug">
                  {w.title}
                </h3>
              </div>
              <p className="text-offwhite/60 text-sm leading-relaxed">{w.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Who Is It For ─────────────────────────────────────────────────────────────

function WhoIsItFor() {
  const audiences = [
    "Leadership teams seeking measurable improvement in organizational communication",
    "Managers and supervisors navigating complex team dynamics",
    "High-potential employees being developed for leadership",
    "Athletic programs building off-field leadership capacity",
    "Municipal and frontline teams facing high-pressure communication",
    "Community organizations developing internal leadership infrastructure",
  ];

  return (
    <section className="bg-smoke py-24 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        <div>
          <p className="text-gold text-xs font-semibold uppercase tracking-[0.22em] mb-4">
            Who It&apos;s For
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-offwhite leading-tight tracking-tight mb-6">
            Right for Your Team?
          </h2>
          <p className="text-offwhite/60 text-lg leading-relaxed mb-5">
            If your team is dealing with communication challenges, leadership
            gaps, or the need to develop stronger emotional intelligence — this
            program was built for you.
          </p>
          <p className="text-offwhite/60 text-lg leading-relaxed">
            We customize every engagement to your sector, your team size, and
            your specific goals.
          </p>
        </div>
        <div className="space-y-3">
          {audiences.map((a) => (
            <div
              key={a}
              className="flex items-center gap-3 bg-ink border border-white/10 rounded-xl px-5 py-4"
            >
              <CheckCircle2 size={16} className="text-purple shrink-0" />
              <p className="text-offwhite/80 text-sm">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Comm Change Pitch ─────────────────────────────────────────────────────────

function CommChangePitch() {
  return (
    <section className="bg-ink py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-gold text-xs font-semibold uppercase tracking-[0.22em] mb-4">
          The Bottom Line
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-offwhite leading-tight tracking-tight mb-6">
          If communication doesn&apos;t change,
          <br />
          <em className="not-italic text-purple">nothing else will.</em>
        </h2>
        <p className="text-offwhite/60 text-lg leading-relaxed max-w-2xl mx-auto">
          You can invest in strategy, systems, and talent —
          <br />
          but if leaders can&apos;t communicate clearly, handle tension, and
          show up under pressure, those investments break down.
          <br /><br />
          This program exists to close that gap.
        </p>
      </div>
    </section>
  );
}

// ── Programs CTA ──────────────────────────────────────────────────────────────

function ProgramsCTA() {
  return (
    <section className="bg-purple py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight mb-5">
          Let&apos;s Build the Right Program
          <br />
          for Your Team.
        </h2>
        <p className="text-white/70 text-lg max-w-xl mx-auto mb-10">
          Every engagement starts with a free consultation. Tell us what your
          team needs — we&apos;ll design the experience around it.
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
        <p className="mt-6 text-white/40 text-sm">
          All programs are custom-quoted based on your team and goals.
        </p>
      </div>
    </section>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function ProgramsPage() {
  return (
    <>
      <PageHero />
      <FeaturedProgram />
      <WeekByWeek />
      <WhoIsItFor />
      <CommChangePitch />
      <ProgramsCTA />
    </>
  );
}
