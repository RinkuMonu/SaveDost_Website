import { buildApprovedPageMetadata } from "../../../components/SEO/approvedPageSeo";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Code2,
  Compass,
  Handshake,
  Headphones,
  Heart,
  Lightbulb,
  LineChart,
  Palette,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import FAQ from "../../../components/Bike Insurance/FAQ";
import ScrollReveal from "../../../components/ScrollReveal";

const originalPageMetadata = {
  title: "Our Team | finUnique",
  description:
    "Meet the technology, growth and engagement teams working together to build and support finUnique.",
};

const technicalTeam = [
  {
    name: "Rajyavardhan Singh",
    role: "Technical Team",
    designation: "Backend Developer",
    image: "/teams/RajRajyavardhan Singh.jpeg",
  },
  {
    name: "Rahul Singh",
    role: "Technical Team",
    designation: "Backend Developer",
    image: "/teams/Rahul Singh.jpeg",
  },
  {
    name: "Rinku Yadav",
    role: "Technical Team",
    designation: "Server Administrator",
    image: "/teams/Rinku yadav.jpeg",
  },
  {
    name: "Devika Chhipa",
    role: "Technical Team",
    designation: "Senior Frontend Developer",
    image: "/teams/Devika Chhipa.jpeg",
  },
  {
    name: "Khyati Jain",
    role: "Technical Team",
    designation: "UI/UX Designer",
    image: "/teams/Khyati Jain.jpeg",
  },
  {
    name: "Rahul Jain",
    role: "Technical Team",
    designation: "Frontend Developer Intern",
    image: "/teams/Rahul Jain.png",
  },
];

const growthTeam = [
  {
    name: "Chandan Sharma",
    role: "Growth & Engagement",
    designation: "SEO Specialist",
    image: "/teams/Chandan Sharma.jpeg",
  },
  {
    name: "Vishal Prajapat",
    role: "Growth & Engagement",
    designation: "Data Analyst & Social Media Manager",
    image: "/teams/Vishhal_Prajapat.jpeg",
  },
  {
    name: "Devika Jain",
    role: "Growth & Engagement",
    designation: "Content Writer & Social Media Manager",
    image: "/teams/Devika Jain.jpeg",
  },
  {
    name: "Sejal Gupta",
    role: "Growth & Engagement",
    designation: "Junior AI/ML Engineer",
    image: "/teams/sejal gupta.jpeg",
  },
];

const departments = [
  {
    icon: Code2,
    title: "Engineering & Infrastructure",
    text: "Builds reliable web and backend services, monitors uptime, and keeps everyday payment journeys responsive and secure.",
  },
  {
    icon: Palette,
    title: "UI/UX & Product Design",
    text: "Designs clean, readable screens and intuitive step-by-step flows so users can complete tasks with minimal effort.",
  },
  {
    icon: LineChart,
    title: "Growth, Content & Analytics",
    text: "Publishes clear service guides, tracks user insights, improves discoverability, and keeps communication helpful and accurate.",
  },
  {
    icon: Headphones,
    title: "Operations & Support",
    text: "Assists users with account, billing, and transaction queries while relaying real feedback back to product teams.",
  },
];

const cultureHighlights = [
  {
    icon: Compass,
    title: "Clear Ownership",
    text: "Every team member understands how their work improves the experience for real users.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Learning",
    text: "From interns to senior engineers, everyone learns through feedback, reviews, and hands-on building.",
  },
  {
    icon: Handshake,
    title: "Cross-Team Collaboration",
    text: "Engineering, design, content, and support work closely rather than operating in silos.",
  },
  {
    icon: Sparkles,
    title: "Practical Craft",
    text: "We prefer simple, dependable solutions over unnecessary complexity.",
  },
];

const hiringSteps = [
  {
    step: "01",
    title: "Share your profile",
    text: "Tell us about your skills, portfolio, or projects and the role you're excited about.",
  },
  {
    step: "02",
    title: "Introductory conversation",
    text: "Meet the team to discuss your background, interests, and how we work at finUnique.",
  },
  {
    step: "03",
    title: "Practical discussion",
    text: "Walk through a realistic problem, design task, or campaign aligned to the role.",
  },
  {
    step: "04",
    title: "Welcome aboard",
    text: "If there's a mutual fit, we align on expectations and get you started with the team.",
  },
];

const teamFaqs = [
  {
    question: "Which teams work behind finUnique?",
    answer:
      "finUnique brings together backend and frontend engineers, server administrators, UI/UX designers, SEO and analytics specialists, content writers, AI/ML engineers, operations, and user support.",
  },
  {
    question: "How can I apply for a role or internship at finUnique?",
    answer:
      "Use the See Opportunities link in the Careers section or reach out via the Contact Us page with your resume, portfolio, or GitHub profile and the area you are interested in.",
  },
  {
    question: "Does finUnique welcome freshers and interns?",
    answer:
      "Yes—our teams include both experienced builders and interns/junior engineers who contribute directly to real product and growth work.",
  },
  {
    question: "How do I reach the team for partnerships or feedback?",
    answer:
      "Visit the Contact Us page to send your partnership proposal, service feedback, or support query to the relevant team.",
  },
  {
    question: "What does the Technical Team handle at finUnique?",
    answer:
      "Backend developers, frontend developers, server administrators, and UI/UX designers collaborate to build web flows, maintain uptime, secure APIs, and refine responsive layouts.",
  },
  {
    question: "How does the Growth & Engagement team support users?",
    answer:
      "SEO, analytics, content, social media, and AI/ML team members publish clear guides, study real usage trends, and keep service information easy to discover and understand.",
  },
  {
    question: "How does customer feedback reach the product team?",
    answer:
      "Support and operations teams review user messages received via Contact Us and share recurring issues or usability ideas directly with engineering and design.",
  },
  {
    question: "Who leads the overall vision behind finUnique?",
    answer:
      "finUnique is led by founder Mr. Dinesh Kumar, focusing on simple, transparent, and accessible everyday digital finance experiences.",
  },
];

const values = [
  {
    icon: Heart,
    title: "Customer First",
    text: "We start with the needs and experience of every finUnique user.",
  },
  {
    icon: ShieldCheck,
    title: "Work with Integrity",
    text: "We value honest communication, responsible decisions and trust.",
  },
  {
    icon: Users,
    title: "Grow Together",
    text: "Technology, engagement and support work as one connected team.",
  },
  {
    icon: Lightbulb,
    title: "Keep Improving",
    text: "We learn, refine and improve the experience one useful step at a time.",
  },
];

function initials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

function TeamMemberCard({ member, tone = "blue" }) {
  const isGreen = tone === "green";

  return (
    <article className="group overflow-hidden rounded-2xl border border-[#dbe9ec] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(12,61,76,.12)]">
      <div
        className={`relative h-[330px] overflow-hidden ${isGreen ? "bg-[#f1f8ec]" : "bg-[#edf7f9]"}`}
      >
        {member.image ? (
          <Image
            src={member.image}
            alt={`${member.name}, ${member.role} at finUnique`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-top transition duration-500 group-hover:scale-[1.025]"
          />
        ) : (
          <div className="grid h-full place-items-center">
            <span
              className={`grid h-28 w-28 place-items-center rounded-full text-3xl font-extrabold ${isGreen ? "bg-[#dceecd] text-[#4f8c25]" : "bg-[#d6edf2] text-[#026381]"}`}
            >
              {initials(member.name)}
            </span>
          </div>
        )}
        <span
          className={`absolute left-4 top-4 rounded-full px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[.13em] ${isGreen ? "bg-[#e2f2d6] text-[#4f8c25]" : "bg-white/90 text-[#026381]"} shadow-sm backdrop-blur`}
        >
          {member.role}
        </span>
      </div>
      <div className="p-5">
        <h3 className="text-xl font-extrabold text-[#0C3D4C]">{member.name}</h3>
        <p
          className={`mt-2 text-sm font-semibold ${isGreen ? "text-[#57932d]" : "text-[#0289ad]"}`}
        >
          {member.designation}
        </p>
      </div>
    </article>
  );
}

function TeamSection({
  eyebrow,
  title,
  description,
  members,
  icon: Icon,
  tone = "blue",
  alternate = false,
}) {
  return (
    <section className={`${alternate ? "bg-[#f5fafb]" : "bg-white"} px-5 py-16 sm:px-8 lg:py-24`}>
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span
                className={`grid h-10 w-10 place-items-center rounded-xl ${tone === "green" ? "bg-[#e7f4dd] text-[#57932d]" : "bg-[#e5f4f7] text-[#026381]"}`}
              >
                <Icon size={20} />
              </span>
              <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
                {eyebrow}
              </p>
            </div>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              {title}
            </h2>
          </div>
          {description && (
            <p className="max-w-xl text-sm leading-7 text-slate-600 lg:text-right">{description}</p>
          )}
        </ScrollReveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member, index) => (
            <ScrollReveal key={member.name} delay={(index % 3) * 0.07} className="h-full">
              <TeamMemberCard member={member} tone={tone} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function TeamPage() {
  return (
    <main className="overflow-hidden bg-white">
      <section className="relative bg-[#edf8fa] px-5 py-14 sm:px-8 lg:py-20">
        <div className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-[#00a8e8]/8 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[.95fr_1.05fr]">
          <ScrollReveal direction="left">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#b8dfe7] bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-[.16em] text-[#026381]">
              <Sparkles size={15} /> The people at finUnique
            </span>
            <h1 className="mt-6 max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight text-[#0C3D4C] sm:text-5xl lg:text-[58px]">
              One team, building simpler digital experiences.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Meet the people who build our technology, support our services and help finUnique grow
              with its users.
            </p>
            <div className="mt-8 flex flex-wrap gap-6">
              <div>
                <p className="text-2xl font-extrabold text-[#026381]">40+</p>
                <p className="text-xs font-semibold text-slate-500">Total team members</p>
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={0.12} className="relative h-[320px] sm:h-[430px]">
            <Image
              src="/teams/team.png"
              alt="The finUnique team"
              fill
              priority
              className="object-contain"
            />
          </ScrollReveal>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 lg:py-18">
        <div className="mx-auto grid max-w-7xl gap-6 rounded-2xl border border-[#dcebed] bg-white p-6 shadow-[0_14px_35px_rgba(12,61,76,.06)] sm:grid-cols-3 sm:p-8">
          {[
            ["Technology", "Building secure, clear and useful digital journeys."],
            ["Service", "Keeping the user experience practical and dependable."],
            ["Growth", "Helping more people discover and use finUnique."],
          ].map(([title, text], index) => (
            <ScrollReveal
              key={title}
              delay={index * 0.07}
              className="flex gap-4 sm:border-r sm:border-[#e1edef] sm:pr-6 sm:last:border-0"
            >
              <span className="text-sm font-black text-[#82bf4f]">0{index + 1}</span>
              <div>
                <h2 className="font-extrabold text-[#0C3D4C]">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="bg-white px-5 pb-4 pt-12 sm:px-8 lg:pt-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 rounded-[28px] border border-[#dcebed] bg-[linear-gradient(135deg,#f7fbfc_0%,#eef8fa_100%)] p-6 shadow-[0_14px_34px_rgba(12,61,76,.06)] sm:p-8 lg:flex-row lg:p-10">
          <div className="relative h-56 w-56 shrink-0 overflow-hidden rounded-2xl border border-white bg-white shadow-md">
            <Image
              src="/about/founder.jpeg"
              alt="Mr. Dinesh Kumar, Founder of finUnique"
              fill
              sizes="224px"
              className="object-cover object-top"
            />
          </div>
          <div className="text-center lg:text-left">
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
              Leadership
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
              Mr. Dinesh Kumar — Founder
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
              Guided by the goal of making everyday digital payments and utility services easier to
              access and understand, Mr. Dinesh Kumar leads the company&apos;s direction across
              technology, service clarity, and user trust.
            </p>
            <Link
              href="/about#leadership"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-extrabold text-[#026381] hover:underline"
            >
              Read more about our vision <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <TeamSection
        eyebrow="Technical Team"
        title="The people building our platform"
        members={technicalTeam}
        icon={Code2}
        alternate
      />
      <TeamSection
        eyebrow="Growth & Engagement"
        title="The people expanding our digital reach"
        members={growthTeam}
        icon={Handshake}
        tone="green"
      />

      <section className="bg-[#f5fafb] px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
              How We Collaborate
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              What every function contributes
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Behind every smooth recharge, bill payment, or insurance guide is coordination across
              focused, connected teams.
            </p>
          </ScrollReveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {departments.map(({ icon: Icon, title, text }, index) => (
              <ScrollReveal key={title} delay={index * 0.06} className="h-full">
                <article className="h-full rounded-2xl border border-[#dbe9ec] bg-white p-6 shadow-[0_8px_22px_rgba(12,61,76,.05)]">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#eaf7f9] text-[#026381]">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
              Life at finUnique
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              A culture built on clarity and teamwork
            </h2>
          </ScrollReveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cultureHighlights.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#dbe9ec] bg-[#f7fbfc] p-6"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#e7f4dd] text-[#4f8c25]">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-[28px] border border-[#dbe9ec] bg-[#edf8fa] p-6 sm:p-8 lg:p-10">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
                Hiring Process
              </p>
              <h3 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                Simple, transparent steps to join us
              </h3>
            </div>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {hiringSteps.map((item) => (
                <article
                  key={item.step}
                  className="rounded-2xl border border-[#d6e8ec] bg-white p-5"
                >
                  <span className="text-xs font-black tracking-[.15em] text-[#82bf4f]">
                    STEP {item.step}
                  </span>
                  <h4 className="mt-2 text-base font-extrabold text-[#0C3D4C]">{item.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0C3D4C] px-5 py-16 text-white sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#9de4ef]">
              How we work
            </p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Values shared across every team
            </h2>
          </ScrollReveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }) => (
              <ScrollReveal key={title} className="h-full">
                <article className="h-full rounded-2xl border border-white/10 bg-white/6 p-6">
                  <Icon size={22} className="text-[#91d05a]" />
                  <h3 className="mt-5 text-lg font-extrabold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/65">{text}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:py-20">
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 overflow-hidden rounded-[30px] bg-[#123e62] px-7 py-11 text-white shadow-[0_22px_55px_rgba(12,61,76,.18)] sm:px-10 lg:grid-cols-[1fr_300px] lg:px-14 lg:py-14">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border-[44px] border-[#8ac954]/10" />
          <div className="pointer-events-none absolute bottom-8 right-[30%] h-3 w-3 rounded-full bg-[#8ac954]" />

          <ScrollReveal direction="left" className="relative">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-[#9de4ef]">
                <BriefcaseBusiness size={22} />
              </span>
              <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#9de4ef]">
                Careers at finUnique
              </p>
            </div>
            <h2 className="mt-6 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Build meaningful fintech experiences with us.
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
              Join a team where technology, service and fresh ideas come together to make everyday
              digital finance easier for users.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {["Technology", "Growth & Engagement", "Design", "Customer Support"].map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-white/15 bg-white/7 px-4 py-2 text-xs font-semibold text-white/85"
                >
                  {area}
                </span>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal
            direction="right"
            delay={0.1}
            className="relative rounded-2xl border border-white/12 bg-white/8 p-6 backdrop-blur-sm"
          >
            <span className="grid h-13 w-13 place-items-center rounded-xl bg-[#8ac954] text-white shadow-lg">
              <Sparkles size={24} />
            </span>
            <h3 className="mt-5 text-xl font-extrabold">Find your next opportunity</h3>
            <p className="mt-2 text-sm leading-6 text-white/65">
              Tell us about your skills and the kind of work you want to do.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-[#123e62] transition hover:-translate-y-0.5 hover:bg-[#eef8fa]"
            >
              See Opportunities <ArrowRight size={17} />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <FAQ
        faqs={teamFaqs.slice(0, 7)}
        label="Team & Careers"
        title="Frequently Asked Questions"
        subheading="Answers about the teams behind finUnique, internships, hiring, and partnership inquiries."
        backgroundClass="bg-[#F3F0F8]"
      />
    </main>
  );
}

export const metadata = buildApprovedPageMetadata("/team", originalPageMetadata);
