'use client'

import { categoryLabels, type ProjectCategory } from '@/types/project'

const categories: { value: 'all' | ProjectCategory; label: string }[] = [
  { value: 'all', label: 'All' },
  ...Object.entries(categoryLabels).map(([value, label]) => ({ value: value as ProjectCategory, label })),
]

interface ProjectFilterProps {
  active: 'all' | ProjectCategory
  onChange: (cat: 'all' | ProjectCategory) => void
  counts: Record<string, number>
}

export default function ProjectFilter({ active, onChange, counts }: ProjectFilterProps) {
  return (
    <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
      {categories.map((cat) => {
        const isActive = active === cat.value
        const count = counts[cat.value] ?? 0
        return (
          <button
            key={cat.value}
            aria-pressed={isActive}
            onClick={() => onChange(cat.value)}
            className={`px-4 py-2 min-h-11 rounded-lg border text-sm font-medium transition-colors duration-200 ${
              isActive
                ? 'bg-sky-400 border-transparent text-zinc-950'
                : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-zinc-200'
            }`}
          >
            {cat.label}
            <span className="ml-1.5 font-mono text-xs">{count}</span>
          </button>
        )
      })}
    </div>
  )
}
