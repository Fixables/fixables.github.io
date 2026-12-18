import Link from 'next/link'
import type { ProjectData } from '@/types/project'
import TechBadge from './TechBadge'
import StatusBadge from './StatusBadge'
import CardVideo from './CardVideo'

interface ProjectCardProps {
  project: ProjectData
  variant?: 'default' | 'large'
}

export default function ProjectCard({ project, variant = 'default' }: ProjectCardProps) {
  if (variant === 'large') {
    return (
      <Link href={`/projects/${project.slug}`} className="group block h-full">
        <article className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden h-full hover:border-sky-400/50 transition-all duration-300 hover:shadow-xl hover:shadow-sky-400/5 lg:grid lg:grid-cols-2">
          <div className="relative overflow-hidden bg-zinc-800 aspect-video lg:aspect-auto lg:min-h-[300px]">
            {project.coverImage ? (
              <img
                src={project.coverImage}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="font-mono text-xs text-zinc-600 uppercase tracking-widest">{project.category}</span>
              </div>
            )}
          </div>
          <div className="p-6 sm:p-8 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="font-mono text-xs text-sky-400 tracking-widest uppercase">Featured</span>
              <span className="font-mono text-xs text-zinc-400">{project.date}</span>
              {project.status && <StatusBadge status={project.status} />}
            </div>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {(project.categories ?? [project.category]).map((c) => (
                <TechBadge key={c} label={c} variant="category" />
              ))}
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-zinc-50 mb-3 group-hover:text-sky-400 transition-colors leading-tight">
              {project.title}
            </h3>
            <p className="text-base text-zinc-400 mb-5 leading-relaxed">{project.tagline}</p>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.slice(0, 7).map((tag) => (
                <TechBadge key={tag} label={tag} />
              ))}
            </div>
          </div>
        </article>
      </Link>
    )
  }

  return (
    <article className="group relative bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden h-full hover:border-zinc-700 focus-within:border-sky-400 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-400/5">
      <div className="aspect-video bg-zinc-800 relative overflow-hidden">
        {project.previewVideo ? (
          <CardVideo {...project.previewVideo} poster={project.coverImage} />
        ) : project.coverImage ? (
          <img
            src={project.coverImage}
            alt={project.study?.figures[0].alt ?? ''}
            loading="lazy"
            className={`w-full h-full ${project.study ? 'object-contain bg-white' : 'object-cover group-hover:scale-105 transition-transform duration-500'}`}
          />
        ) : (
          <div className="w-full h-full flex flex-col gap-3 items-center justify-center font-mono">
            {project.specs?.slice(0, 2).map(spec => (
              <span key={spec.label} className="text-zinc-300 first:text-xl first:text-sky-400">{spec.value}</span>
            ))}
          </div>
        )}
      </div>
      <div className="p-5">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          {project.status && <StatusBadge status={project.status} />}
          <span className="font-mono text-xs text-zinc-400 ml-auto">{project.date}</span>
        </div>
        <div className="flex flex-wrap gap-1.5 mb-3">
          {(project.categories ?? [project.category]).map((c) => (
            <TechBadge key={c} label={c} variant="category" />
          ))}
        </div>
        <h3 className="text-base font-semibold text-zinc-50 mb-2 group-hover:text-sky-400 transition-colors leading-snug">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">{project.title}</Link>
        </h3>
        <p className="text-sm text-zinc-400 mb-4 leading-relaxed">{project.tagline}</p>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 5).map((tag) => (
            <TechBadge key={tag} label={tag} />
          ))}
        </div>
      </div>
    </article>
  )
}
