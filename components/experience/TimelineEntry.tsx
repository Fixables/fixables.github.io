import Link from "next/link";
import Image from "next/image";
import { ExperienceEntry } from "@/types/experience";
import AnimatedReveal from "@/components/ui/AnimatedReveal";

interface TimelineEntryProps {
  entry: ExperienceEntry;
}

const typeColors: Record<string, string> = {
  work: "bg-green-400",
  education: "bg-sky-400",
  "design-team": "bg-violet-400",
  volunteer: "bg-amber-400",
};

export default function TimelineEntry({ entry }: TimelineEntryProps) {
  return (
    <AnimatedReveal>
      <div className="relative pl-12 sm:pl-16">
        {/* Dot or logo */}
        {entry.logo ? (
          <a
            href={entry.logoUrl ?? "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute left-4 sm:left-6 top-12 -translate-y-1/2 -translate-x-1/2 w-12 h-12 rounded-full overflow-hidden border border-zinc-700 bg-zinc-800 block ring-4 ring-zinc-950"
          >
            <Image
              src={entry.logo}
              alt=""
              width={48}
              height={48}
              className="object-cover w-full h-full"
            />
          </a>
        ) : (
          <div
            className={`absolute left-4 sm:left-6 top-1.5 -translate-x-1/2 w-3 h-3 rounded-full ${typeColors[entry.type]} ring-4 ring-zinc-950`}
          />
        )}

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
            <div>
              <h3 className="text-lg font-semibold text-zinc-50">
                {entry.role}
              </h3>
              <p className="text-sky-400 font-medium">{entry.organization}</p>
              <p className="text-sm text-zinc-500">{entry.location}</p>
            </div>
            <div className="text-right">
              <p className="font-mono text-sm text-zinc-400">
                {entry.startDate} - {entry.endDate}
              </p>
            </div>
          </div>

          {/* Scholarship callout */}
          {entry.scholarship && (
            <div className="mb-4 bg-sky-400/10 border border-sky-400/20 rounded-lg p-4">
              <p className="font-mono text-xs text-sky-400 uppercase tracking-wider mb-1">
                Merit Scholarship
              </p>
              <p className="text-sky-300 font-semibold text-lg">
                {entry.scholarship.amount}
              </p>
              <p className="text-sm text-zinc-400 mt-1">
                {entry.scholarship.description}
              </p>
            </div>
          )}

          {/* Highlights - grouped by project */}
          {entry.highlightGroups && entry.highlightGroups.length > 0 && (
            <div className="space-y-4">
              {entry.highlightGroups.map((group) => (
                <div key={group.title}>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <h4 className="text-sm font-semibold text-zinc-200">
                      {group.projectSlug ? (
                        <Link href={`/projects/${group.projectSlug}`} className="text-sky-400 underline underline-offset-4 hover:text-sky-300">
                          {group.title}
                        </Link>
                      ) : group.title}
                    </h4>
                    {group.badge && (
                      <span className="text-xs font-mono text-sky-400 bg-sky-400/10 border border-sky-400/20 px-1.5 py-0.5 rounded">
                        {group.badge}
                      </span>
                    )}
                  </div>
                  {group.items.length > 0 && (
                    <ul className="space-y-2 pl-1">
                      {group.items.map((item, i) => (
                        <li
                          key={i}
                          className="flex gap-2 text-sm text-zinc-400 leading-relaxed"
                        >
                          <span className="text-sky-400 flex-shrink-0 leading-relaxed">
                            ›
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Highlights - flat list */}
          {entry.highlights && entry.highlights.length > 0 && (
            <ul className="space-y-2">
              {entry.highlights.map((highlight, i) => (
                <li
                  key={i}
                  className="flex gap-2 text-sm text-zinc-400 leading-relaxed"
                >
                  <span className="text-sky-400 flex-shrink-0 leading-relaxed">
                    ›
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Tags */}
          {entry.tags && entry.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-zinc-800">
              {entry.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs text-zinc-500 bg-zinc-800 px-2 py-0.5 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </AnimatedReveal>
  );
}
