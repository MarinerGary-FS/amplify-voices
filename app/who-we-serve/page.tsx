import Link from "next/link";
import { ArrowRight } from "lucide-react";

// ── Page Hero ─────────────────────────────────────────────────────────────────

function PageHero() {
  return (
    <section className="relative bg-ink pt-36 pb-20 px-6 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-[-20%] right-[10%] w-[600px] h-[600px] rounded-full bg-purple/8 blur-[140px]" />
      </div>
      <div className="relative max-w-4xl mx-auto">
        <p className="text-gold text-xs font-semibold uppercase tracking-[0.22em] mb-4">
          Who We Serve
        </p>
        <h1 className="text-5xl md:text-6xl font-bold text-offwhite leading-tight tracking-tight mb-6">
          Leadership Development
          <br />
          for Every Sector,
          <br />
          <em className="not-italic text-purple">Every Environment.</em>
        </h1>
        <p className="text-offwhite/60 text-xl leading-relaxed max-w-2xl">
          Communication challenges are universal. Our programs are designed to
          meet each sector where it is — with context, specificity, and applied
          practice.
        </p>
      </div>
    </section>
  );
}

// ── Sector Section Component ──────────────────────────────────────────────────

interface SectorSectionProps {
  id: string;
  label: string;
  headline: string;
  description: string;
  challenges: string[];
  outcomes: string[];
  light?: boolean;
}

function SectorSection({
  id,
  label,
  headline,
  description,
  challenges,
  outcomes,
  light = false,
}: SectorSectionProps) {
  return (
    <section id={id} className={`py-24 px-6 ${light ? "bg-offwhite" : "bg-smoke"}`}>
      <div className="max-w-7xl mx-auto">
        <p
          className={`text-xs font-semibold uppercase tracking-[0.22em] mb-4 ${
            light ? "text-purple" : "text-gold"
          }`}
        >
          {label}
        </p>
        <h2
          className={`text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-6 max-w-2xl ${
            light ? "text-ink" : "text-offwhite"
          }`}
        >
          {headline}
        </h2>
        <p
          className={`text-lg leading-relaxed max-w-2xl mb-12 ${
            light ? "text-charcoal" : "text-offwhite/60"
          }`}
        >
          {description}
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div
            className={`rounded-2xl p-7 border ${
              light
                ? "bg-white/70 border-charcoal/10"
                : "bg-ink border-white/10"
            }`}
          >
            <p
              className={`text-xs font-semibold uppercase tracking-widest mb-5 ${
                light ? "text-charcoal/50" : "text-offwhite/30"
              }`}
            >
              Common Challenges
            </p>
            <ul className="space-y-3">
              {challenges.map((c) => (
                <li
                  key={c}
                  className={`flex items-start gap-3 text-sm leading-relaxed ${
                    light ? "text-charcoal" : "text-offwhite/70"
                  }`}
                >
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple shrink-0" />
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div
            className={`rounded-2xl p-7 border ${
              light
                ? "bg-white/70 border-charcoal/10"
                : "bg-ink border-white/10"
            }`}
          >
            <p
              className={`text-xs font-semibold uppercase tracking-widest mb-5 ${
                light ? "text-charcoal/50" : "text-offwhite/30"
              }`}
            >
              What They Gain
            </p>
            <ul className="space-y-3">
              {outcomes.map((o) => (
                <li
                  key={o}
                  className={`flex items-start gap-3 text-sm leading-relaxed ${
                    light ? "text-charcoal" : "text-offwhite/70"
                  }`}
                >
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8">
          <Link
            href="/contact"
            className={`inline-flex items-center gap-2 text-sm font-semibold group transition-colors ${
              light
                ? "text-purple hover:text-purple-dark"
                : "text-gold hover:text-offwhite"
            }`}
          >
            Explore the Program
            <ArrowRight
              size={14}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

// ── Env Change Problem ────────────────────────────────────────────────────────

function EnvChangeProblem() {
  return (
    <section className="bg-smoke py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-gold text-xs font-semibold uppercase tracking-[0.22em] mb-4">
          The Common Thread
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-offwhite leading-tight tracking-tight mb-6">
          The environment changes.
          <br />
          <em className="not-italic text-purple">The problem doesn&apos;t.</em>
        </h2>
        <p className="text-offwhite/60 text-lg leading-relaxed max-w-2xl mx-auto">
          Corporate teams, frontline workers, athletes, and workforce programs
          all face the same challenge — communication under pressure.
          <br /><br />
          That&apos;s what we solve.
        </p>
      </div>
    </section>
  );
}

// ── CTA ───────────────────────────────────────────────────────────────────────

function WhoServeCTA() {
  return (
    <section className="bg-purple py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight mb-5">
          Your Sector. Your Team.
          <br />
          Our System.
        </h2>
        <p className="text-white/70 text-lg max-w-xl mx-auto mb-10">
          We don&apos;t deliver off-the-shelf programs. Every engagement is
          designed around your environment, your people, and your goals.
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

const sectors: SectorSectionProps[] = [
  {
    id: "corporate",
    label: "Corporate Teams",
    headline: "Lead With Clarity. Communicate With Impact.",
    description:
      "High-performing corporate teams face some of the most complex communication environments — hierarchy, politics, pressure, and change. We build the capacity to navigate all of it with clarity and intention.",
    challenges: [
      "Miscommunication across levels and departments",
      "Leadership styles that create friction or disengagement",
      "Passive communication that blocks informed decisions",
      "Change management without authentic leadership voice",
    ],
    outcomes: [
      "Leaders communicate directly across every level without friction",
      "Leaders facilitate — instead of just managing",
      "Leaders respond with emotional clarity instead of reacting",
      "Teams operate with observable alignment and shared accountability",
    ],
    light: false,
  },
  {
    id: "municipal",
    label: "Municipal & Frontline Teams",
    headline: "Leadership for the People Serving the People.",
    description:
      "Frontline workers and municipal employees operate in some of the most demanding communication environments in existence — high stakes, high stress, and rarely any training for it. We change that.",
    challenges: [
      "Navigating bureaucratic systems while leading with humanity",
      "High-stress communication with the public and within teams",
      "Leadership development with limited time and resources",
      "Tension between compliance and authentic connection",
    ],
    outcomes: [
      "Frontline leaders apply communication tools in the moment",
      "Leaders hold presence under public pressure without shutting down",
      "Teams build trust through consistent, honest communication",
      "Leaders sustain composure under institutional pressure",
    ],
    light: true,
  },
  {
    id: "athletic",
    label: "Athletic & Performance Spaces",
    headline: "Championship Culture Starts Off the Field.",
    description:
      "The most successful athletes and coaches understand that performance is built through communication — how you lead, how you respond, and how you build trust under pressure. We develop that capacity.",
    challenges: [
      "Identity and leadership gaps during performance transitions",
      "Coach-athlete communication breakdowns",
      "Leadership responsibility without leadership development",
      "Team culture built on performance but not on sustained trust",
    ],
    outcomes: [
      "Athletes lead with the same presence off the field as on it",
      "Coaches and athletes communicate with precision under pressure",
      "Teams build chemistry through honest, structured dialogue",
      "Leaders carry clear voice and presence into every environment",
    ],
    light: false,
  },
  {
    id: "workforce",
    label: "Workforce Development",
    headline: "Communication Is the Skill Behind Every Other Skill.",
    description:
      "Workforce development programs invest in hard skills — but the gap is almost always communication. We build the capacity that makes every other investment stick.",
    challenges: [
      "Participants struggle to advocate for themselves in professional settings",
      "Teams lack the communication tools to navigate workplace conflict",
      "Leaders emerge without the presence or voice to be effective",
      "Progress stalls because interpersonal friction goes unaddressed",
    ],
    outcomes: [
      "Participants communicate with clarity and confidence in professional settings",
      "Individuals navigate workplace tension without shutting down or escalating",
      "Emerging leaders develop voice, presence, and communication structure",
      "Organizations see measurable gains in retention, cohesion, and performance",
    ],
    light: true,
  },
  {
    id: "community",
    label: "Community Organizations",
    headline: "Develop the Voices That Move Communities.",
    description:
      "Nonprofits and civic organizations are filled with people driven by purpose — but often under-resourced in the leadership development that makes purpose sustainable. We build that infrastructure.",
    challenges: [
      "Leadership gaps as organizations grow and evolve",
      "Communication silos between staff, volunteers, and leadership",
      "Limited investment in internal leadership development",
      "Vision without the communication infrastructure to scale it",
    ],
    outcomes: [
      "Organizations communicate with one clear, unified voice",
      "Leadership grows from within — not brought in from outside",
      "Teams align around a shared vision with clarity and conviction",
      "Organizations build sustained leadership development from the inside out",
    ],
    light: true,
  },
];

export default function WhoWeServePage() {
  return (
    <>
      <PageHero />
      {sectors.map((s) => (
        <SectorSection key={s.id} {...s} />
      ))}
      <EnvChangeProblem />
      <WhoServeCTA />
    </>
  );
}
