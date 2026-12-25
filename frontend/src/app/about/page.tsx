import Link from "next/link";
import { PageHero } from "@/components/website/page-hero";

const stats = [
  { value: "500+", label: "Students trained" },
  { value: "15", label: "Courses offered" },
  { value: "98%", label: "Placement rate" },
  { value: "20+", label: "Expert trainers" },
];

const features = [
  {
    title: "Comprehensive Curriculum",
    description:
      "From Python fundamentals to advanced frameworks, our curriculum covers everything you need to become job-ready.",
    icon: (
      <>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </>
    ),
  },
  {
    title: "Hands-on Projects",
    description:
      "Build real-world Python projects throughout the course, from automation scripts to web applications.",
    icon: (
      <>
        <path d="m8 6-6 6 6 6" />
        <path d="m16 6 6 6-6 6" />
      </>
    ),
  },
  {
    title: "Flexible Learning",
    description:
      "Choose from weekday batches, weekend classes, or self-paced online learning to fit your schedule.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  },
  {
    title: "Placement Support",
    description:
      "Portfolio reviews, mock interviews and hiring referrals with Ranchi and remote-first tech teams.",
    icon: (
      <>
        <path d="M12 2l3 6 6.5 1-4.7 4.6 1.1 6.4L12 17l-5.9 3 1.1-6.4L2.5 9 9 8z" />
      </>
    ),
  },
];

const trainers = [
  {
    name: "Rohit Sharma",
    initials: "RS",
    expertise: "Django & Flask",
    experience: "5 years",
    bio: "Full-stack Python developer with 5 years of experience building web applications and APIs.",
    color: "#2f7bf5",
  },
  {
    name: "Priya Singh",
    initials: "PS",
    expertise: "Data Science",
    experience: "3 years",
    bio: "Data scientist specializing in machine learning and predictive modeling using Python.",
    color: "#e0368f",
  },
];

const testimonials = [
  {
    name: "Ankit Kumar",
    role: "Software Developer",
    initials: "AK",
    text: "The Python course transformed my career. From zero to building production web apps in just 3 months. Highly recommended!",
  },
  {
    name: "Priya Singh",
    role: "Data Analyst",
    initials: "PS",
    text: "Best training institute in Ranchi for Python. The hands-on projects and trainer support were invaluable.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#f2f1ee] text-[#101014]">
      <PageHero
        index="01"
        label="About"
        meta="Ranchi · Jharkhand"
        title={
          <>
            We teach Python.
            <br />
            <span className="text-[#2d81ff]">Ranchi builds.</span>
          </>
        }
        description="We provide comprehensive Python programming training in Ranchi, covering everything from basics to advanced frameworks. Our mission is to equip students with the skills they need to build successful careers in software development."
        aside={
          <div className="border border-[#101014]/15 bg-[#faf9f7] shadow-[0_18px_50px_rgba(16,16,20,0.08)]">
            <div className="flex items-center justify-between gap-4 border-b border-[#101014]/15 px-5 py-3">
              <p className="hud-label text-[#101014]/60">Institute snapshot</p>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2d81ff]" />
                <span className="hud-label text-[#101014]/35">Live</span>
              </span>
            </div>
            <div className="grid grid-cols-2 gap-px bg-[#101014]/15">
              {stats.map((stat) => (
                <div key={stat.label} className="bg-[#faf9f7] px-5 py-6">
                  <div className="display-title text-4xl text-[#101014]">{stat.value}</div>
                  <div className="hud-label mt-2 text-[#101014]/45">{stat.label}</div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-[#101014]/15 px-5 py-3">
              <p className="hud-label text-[#101014]/40">Practical · Mentor-led</p>
              <p className="hud-label text-[#101014]/40">Est. Ranchi</p>
            </div>
          </div>
        }
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/courses"
            className="inline-flex h-12 items-center justify-center gap-2 bg-[#101014] px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#f2f1ee] transition-opacity hover:opacity-80"
          >
            Explore Courses
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center border border-[#101014]/40 bg-[#f2f1ee] px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#101014] transition-colors hover:border-transparent hover:bg-[#101014] hover:text-[#f2f1ee]"
          >
            Talk to a Mentor
          </Link>
        </div>
      </PageHero>

      <div className="mx-auto max-w-[1280px] border-x border-[#101014]/15">
        <div className="border-b border-[#101014]/15">
          <div className="flex items-center justify-between gap-4 px-6 py-3 md:px-10">
            <p className="hud-label text-[#101014]/60">
              <span className="text-[#101014]/40">01</span>
              <span aria-hidden="true" className="mx-2 text-[#101014]/40">/</span>
              Why choose us
            </p>
            <p className="hud-label hidden text-[#101014]/40 sm:block">
              Built for careers, not just certificates
            </p>
          </div>
        </div>

        <div className="grid gap-px bg-[#101014]/15 sm:grid-cols-2 xl:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative bg-[#f2f1ee] p-7 transition-colors hover:bg-[#faf9f7] md:p-9"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-[#2d81ff] transition-transform duration-300 group-hover:scale-x-100"
              />
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-11 w-11 items-center justify-center border border-[#101014]/15 bg-[#e9e8e4] text-[#101014] transition-colors group-hover:border-[#2d81ff]/40 group-hover:text-[#2d81ff]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    {feature.icon}
                  </svg>
                </span>
                <span className="hud-label text-[#101014]/30">0{index + 1}</span>
              </div>
              <h2 className="display-title mt-8 text-2xl leading-tight text-black">
                {feature.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#101014]/55">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="border-b border-t border-[#101014]/15">
          <div className="flex items-center justify-between gap-4 px-6 py-3 md:px-10">
            <p className="hud-label text-[#101014]/60">
              <span className="text-[#101014]/40">02</span>
              <span aria-hidden="true" className="mx-2 text-[#101014]/40">/</span>
              People behind the craft
            </p>
            <p className="hud-label hidden text-[#101014]/40 sm:block">
              Mentors &amp; outcomes
            </p>
          </div>
        </div>

        <div className="grid gap-px bg-[#101014]/15 lg:grid-cols-2">
          <div className="bg-[#f2f1ee] p-6 md:p-10">
            <div className="mb-6 flex items-center justify-between gap-4">
              <h2 className="display-title text-3xl text-black md:text-4xl">Our trainers</h2>
              <span className="hud-label border border-[#101014]/15 bg-[#e9e8e4] px-2 py-1 text-[#101014]/50">
                2 mentors
              </span>
            </div>
            <div className="space-y-4">
              {trainers.map((trainer) => (
                <div
                  key={trainer.name}
                  className="group border border-[#101014]/15 bg-[#faf9f7] p-5 transition-colors hover:border-[#101014]/40 md:p-6"
                >
                  <div className="flex items-center gap-4">
                    <span
                      className="flex h-12 w-12 shrink-0 items-center justify-center font-mono text-sm font-bold text-white"
                      style={{ backgroundColor: trainer.color }}
                    >
                      {trainer.initials}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="display-title text-xl text-black">{trainer.name}</h3>
                      <p className="hud-label mt-1 text-[#101014]/40">
                        {trainer.expertise} · {trainer.experience}
                      </p>
                    </div>
                    <span
                      className="hidden h-px w-8 transition-all duration-300 group-hover:w-12 sm:block"
                      style={{ backgroundColor: trainer.color }}
                    />
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#101014]/55">{trainer.bio}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#f2f1ee] p-6 md:p-10">
            <div className="mb-6 flex items-center justify-between gap-4">
              <h2 className="display-title text-3xl text-black md:text-4xl">Testimonials</h2>
              <span className="hud-label flex items-center gap-1.5 border border-[#101014]/15 bg-[#e9e8e4] px-2 py-1 text-[#101014]/50">
                <span className="text-[#2d81ff]">★★★★★</span> 4.8 avg
              </span>
            </div>
            <div className="space-y-4">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.name}
                  className="border border-[#101014]/15 bg-[#faf9f7] p-5 md:p-6"
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2d81ff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
                    <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
                  </svg>
                  <p className="mt-4 text-base leading-relaxed text-[#101014]/80">
                    {testimonial.text}
                  </p>
                  <div className="mt-5 flex items-center gap-3 border-t border-[#101014]/15 pt-4">
                    <span className="flex h-9 w-9 items-center justify-center bg-[#101014] font-mono text-[10px] font-bold text-[#f2f1ee]">
                      {testimonial.initials}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#101014]">{testimonial.name}</p>
                      <p className="hud-label mt-0.5 text-[#101014]/40">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
