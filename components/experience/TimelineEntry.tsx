import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown } from "lucide-react";
import type { ExperienceEntry } from "@/types/experience";
import AnimatedReveal from "@/components/ui/AnimatedReveal";

function Highlights({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-300 marker:text-sky-400">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

export default function TimelineEntry({ entry }: { entry: ExperienceEntry }) {
  const isEducation = entry.type === "education";
  const details = (
    <div className="space-y-5 pt-4">
      {entry.highlightGroups?.map((group) => (
        <section key={group.title}>
          <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <h4 className="font-semibold text-zinc-100">{group.title}</h4>
            {group.badge && <span className="font-mono text-xs text-sky-300">{group.badge}</span>}
          </div>
          <Highlights items={group.items} />
        </section>
      ))}
      {entry.highlights && <Highlights items={entry.highlights} />}
      {entry.tags && (
        <ul className="flex flex-wrap gap-1.5">
          {entry.tags.map((tag) => (
            <li key={tag} className="rounded bg-zinc-800 px-2 py-1 text-xs text-zinc-300">
              {tag}
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  return (
    <AnimatedReveal>
      <article aria-labelledby={entry.id} className="relative pl-11 sm:pl-16">
        {entry.logo && entry.logoUrl ? (
          <a
            href={entry.logoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${entry.organization}`}
            className="absolute left-4 top-9 block h-10 w-10 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border border-zinc-700 bg-zinc-800 ring-4 ring-zinc-950 sm:left-6 sm:top-12 sm:h-12 sm:w-12"
          >
            <Image src={entry.logo} alt="" width={48} height={48} className="h-full w-full object-cover" />
          </a>
        ) : (
          <div className="absolute left-4 top-9 h-3 w-3 -translate-x-1/2 rounded-full bg-sky-400 ring-4 ring-zinc-950 sm:left-6" />
        )}

        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 sm:p-6">
          <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 id={entry.id} className="text-lg font-semibold leading-snug text-zinc-50 sm:text-xl">
              {entry.organization}
            </h2>
            <p className="font-mono text-xs text-zinc-400 sm:text-sm">
              {entry.startDate} – {entry.endDate}
            </p>
          </header>
          <h3 className="mt-1 font-medium text-sky-400">{entry.role}</h3>
          <p className="mt-1 text-sm text-zinc-400">{entry.location}</p>

          <p className="mt-4 leading-relaxed text-zinc-300">{entry.overview}</p>
          {entry.projects && (
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
              {entry.projects.map(({ slug, title }) => (
                <Link
                  key={slug}
                  href={`/projects/${slug}`}
                  className="inline-flex items-center gap-1.5 py-1 text-sm font-medium text-sky-400 hover:text-sky-300 hover:underline underline-offset-4"
                >
                  {title} <ArrowRight size={15} aria-hidden />
                </Link>
              ))}
            </div>
          )}

          {entry.scholarship && (
            <div className="my-5 rounded-lg border border-sky-400/20 bg-sky-400/10 p-4">
              <p className="mb-1 font-mono text-xs uppercase tracking-wider text-sky-400">
                Merit scholarship
              </p>
              <p className="text-lg font-semibold text-sky-300">{entry.scholarship.amount}</p>
              <p className="mt-1 text-sm leading-relaxed text-zinc-300">{entry.scholarship.description}</p>
            </div>
          )}

          {isEducation ? (
            <>
              <h3 className="font-semibold text-zinc-100">Awards and honours</h3>
              {details}
            </>
          ) : (
            <details className="group mt-4 border-t border-zinc-800">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-2 pt-4 text-sm font-medium text-zinc-200 hover:text-sky-300 focus-visible:outline-sky-400 [&::-webkit-details-marker]:hidden">
                <span>
                  {entry.highlightGroups ? "Roles and responsibilities" : "Role details"}
                  <span className="sr-only"> at {entry.organization}</span>
                </span>
                <ChevronDown size={18} aria-hidden className="shrink-0 text-sky-400 transition-transform group-open:rotate-180" />
              </summary>
              {details}
            </details>
          )}
        </div>
      </article>
    </AnimatedReveal>
  );
}
