import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CalendarClock,
  Check,
  FileText,
  Mail,
  MapPin,
  Target,
} from "lucide-react";
import { site } from "@/lib/site";
import {
  roles,
  roleBySlug,
  applyEmail,
  applyHref,
  advertPages,
  deadlineEnd,
  formatDeadline,
} from "@/lib/careers";
import Reveal from "@/components/Reveal";
import AdvertViewer from "@/components/AdvertViewer";

function ApplyButton({ href, className = "" }: { href: string; className?: string }) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 font-semibold text-navy-900 transition-transform hover:scale-[1.02] ${className}`}
    >
      <Mail className="h-4 w-4" /> Apply now
    </a>
  );
}

export function generateStaticParams() {
  return roles.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const role = roleBySlug(slug);
  if (!role) return { title: "Role not found" };
  return {
    alternates: { canonical: `/careers/${role.slug}` },
    title: `${role.title} - Careers`,
    description: role.summary,
    openGraph: {
      type: "article",
      title: `We're hiring: ${role.title} at ${site.shortName}`,
      description: role.summary,
      url: `/careers/${role.slug}`,
    },
  };
}

export default async function RoleDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const role = roleBySlug(slug);
  if (!role) notFound();

  const deadline = formatDeadline(role.deadline);
  const others = roles.filter((r) => r.slug !== role.slug);

  // Google for Jobs structured data
  const jobPosting = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: role.title,
    description: [
      `<p>${role.summary}</p>`,
      ...role.sections.map(
        (s) =>
          `<h3>${s.heading}</h3><ul>${s.items
            .map((it) => `<li>${it.lead ? `${it.lead} ` : ""}${it.text}</li>`)
            .join("")}</ul>`,
      ),
      `<h3>What you'll need</h3><ul>${role.needs.map((n) => `<li>${n}</li>`).join("")}</ul>`,
    ].join(""),
    datePosted: "2026-12-19",
    validThrough: deadlineEnd(role.deadline),
    ...(role.type === "Full-time" ? { employmentType: "FULL_TIME" } : {}),
    hiringOrganization: {
      "@type": "Organization",
      name: site.name,
      sameAs: "https://www.voryncapital.com",
    },
    jobLocation: {
      "@type": "Place",
      address: { "@type": "PostalAddress", addressCountry: "KE" },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPosting) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="absolute inset-0 bg-grid opacity-60" />
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl" />
        <div className="container-x relative py-16 sm:py-20">
          <nav className="mb-6 flex items-center gap-1.5 text-sm text-silver-400">
            <Link href="/" className="hover:text-gold-400 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/careers" className="hover:text-gold-400 transition-colors">Careers</Link>
            <span>/</span>
            <span className="text-silver-300">{role.title}</span>
          </nav>

          <span className="eyebrow !text-gold-400">
            <span className="h-px w-6 bg-current" /> We&rsquo;re hiring
          </span>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            {role.title}
          </h1>
          <p className="mt-2 font-display text-xl font-semibold text-gold-400">{role.tagline}</p>

          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            {role.dept && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-silver-200">
                <Briefcase className="h-3.5 w-3.5" /> {role.dept}
              </span>
            )}
            {role.type && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-silver-200">
                {role.type}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-silver-200">
              <MapPin className="h-3.5 w-3.5" /> {role.location}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-500/20 px-3 py-1 font-semibold text-gold-300 ring-1 ring-gold-500/30">
              <CalendarClock className="h-3.5 w-3.5" /> Apply by {deadline}
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <ApplyButton href={applyHref(role)} />
            <a
              href="#advert"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10"
            >
              <FileText className="h-4 w-4" /> View job advert
            </a>
          </div>
        </div>
      </section>

      {/* The original advert, exactly as designed */}
      <section id="advert" className="scroll-mt-24 bg-cream py-16 sm:py-20">
        <div className="container-x">
          <span className="eyebrow">
            <span className="h-px w-6 bg-current" /> Job advert
          </span>
          <h2 className="mt-2 mb-6 font-display text-3xl font-bold text-navy-800">
            {role.title} &mdash; full advert
          </h2>
          <AdvertViewer title={role.title} pages={advertPages(role)} pdf={role.pdf} />
        </div>
      </section>

      {/* Body */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_340px]">
          <div>
            <Reveal>
              <p className="text-lg leading-relaxed text-silver-600">{role.summary}</p>
              <div className="mt-6 border-l-4 border-gold-500 bg-navy-50/60 px-5 py-4 text-navy-800">
                <strong>You&rsquo;ll need:</strong> {role.keyRequirement}
              </div>
            </Reveal>

            {role.sections.map((section) => (
              <Reveal key={section.heading}>
                <h2 className="mt-12 font-display text-2xl font-bold text-navy-800">
                  {section.heading}
                </h2>
                <ul className="mt-5 space-y-3">
                  {section.items.map((it) => (
                    <li key={it.text} className="flex gap-3 text-silver-600 leading-relaxed">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                      <span>
                        {it.lead && <strong className="text-navy-800">{it.lead} </strong>}
                        {it.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}

            <div className="mt-12 grid gap-8 md:grid-cols-2">
              <Reveal>
                <h2 className="font-display text-2xl font-bold text-navy-800">What you&rsquo;ll need</h2>
                <ul className="mt-5 space-y-3">
                  {role.needs.map((n) => (
                    <li key={n} className="flex gap-3 text-sm text-silver-600 leading-relaxed">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                      {n}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="font-display text-2xl font-bold text-navy-800">How we measure success</h2>
                <ul className="mt-5 space-y-3">
                  {role.success.map((s) => (
                    <li key={s} className="flex gap-3 text-sm text-silver-600 leading-relaxed">
                      <Target className="mt-0.5 h-4 w-4 shrink-0 text-navy-600" />
                      {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <Reveal>
              <div className="mt-12 rounded-2xl border-l-4 border-gold-500 bg-cream p-6">
                <h2 className="font-display text-xl font-bold text-navy-800">Why join Voryn?</h2>
                <p className="mt-2 text-silver-600 leading-relaxed">{role.whyJoin}</p>
              </div>
            </Reveal>
          </div>

          {/* How to apply */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl bg-navy-900 p-6 text-white shadow-lg">
              <p className="text-xs font-bold uppercase tracking-widest text-gold-400">How to apply</p>
              <ol className="mt-4 space-y-3 text-sm text-silver-200">
                <li>
                  <span className="font-semibold text-white">1.</span> Email your CV to{" "}
                  <a href={applyHref(role)} className="font-semibold text-gold-400 underline-offset-2 hover:underline break-all">
                    {applyEmail}
                  </a>
                </li>
                <li>
                  <span className="font-semibold text-white">2.</span> Use{" "}
                  <strong className="text-white">{role.title}</strong> as your email subject.
                </li>
                <li>
                  <span className="font-semibold text-white">3.</span> Send it by{" "}
                  <strong className="text-white">{deadline}</strong>.
                </li>
              </ol>
              <ApplyButton href={applyHref(role)} className="mt-6 w-full" />
              <a
                href="#advert"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <FileText className="h-4 w-4" /> View job advert
              </a>
            </div>

            {others.length > 0 && (
              <div className="mt-6 rounded-2xl border border-silver-200 bg-white p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-silver-400">Other open roles</p>
                <ul className="mt-3 space-y-2">
                  {others.map((r) => (
                    <li key={r.slug}>
                      <Link
                        href={`/careers/${r.slug}`}
                        className="inline-flex items-center gap-1.5 font-semibold text-navy-700 hover:text-gold-600 transition-colors"
                      >
                        {r.title} <ArrowRight className="h-4 w-4" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <Link
              href="/careers"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-silver-500 hover:text-navy-700 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" /> All careers
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}
