'use client'

import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import type { ProjectData } from '@/types/project'
import PCBTabViewer from './PCBTabViewer'
import ProjectGallery from './ProjectGallery'
import SubsystemsAccordion from './SubsystemsAccordion'

type TabId = 'overview' | 'pcb' | 'gallery' | 'report'

interface Tab {
  id: TabId
  label: string
}

export default function ProjectDetailTabs({ project }: { project: ProjectData }) {
  const { sections } = project

  const reportList = project.reports?.length
    ? project.reports
    : project.reportUrl
    ? [{ label: 'Project Report', url: project.reportUrl }]
    : []

  const hasPCB = !!(project.model3d || project.pcbLayers?.length || project.schematic || project.bomData?.length)
  const hasGallery = project.images.length > 0 || !!project.galleryGroups?.length
  const hasReport = reportList.length > 0

  const tabs: Tab[] = [
    { id: 'overview', label: 'Overview' },
    ...(hasPCB      ? [{ id: 'pcb'     as TabId, label: 'PCB Views'      }] : []),
    ...(hasGallery  ? [{ id: 'gallery' as TabId, label: 'Gallery'        }] : []),
    ...(hasReport   ? [{ id: 'report'  as TabId, label: reportList.length > 1 ? 'Design Reports' : 'Project Report' }] : []),
  ]

  const [active, setActive] = useState<TabId>('overview')
  const [activeReport, setActiveReport] = useState(0)

  return (
    <div>
      {/* Tab bar */}
      <div className="flex gap-1 mb-8 bg-zinc-900 border border-zinc-800 rounded-lg p-1 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={`px-4 py-2 rounded text-sm font-medium whitespace-nowrap transition-all ${
              active === tab.id
                ? 'bg-sky-400 text-zinc-950'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overview */}
      {active === 'overview' && (
        <div className="space-y-8">
          {sections.overview && (
            <section>
              <h3 className="text-lg font-semibold text-zinc-50 mb-3">Overview</h3>
              <div className="space-y-4">
                {sections.overview.split('\n\n').map((para, i) => (
                  <p key={i} className="text-zinc-400 leading-relaxed">{para.trim()}</p>
                ))}
              </div>
            </section>
          )}
          {sections.problem && (
            <section>
              <h3 className="text-lg font-semibold text-zinc-50 mb-3">Problem Statement</h3>
              <p className="text-zinc-400 leading-relaxed">{sections.problem}</p>
            </section>
          )}
          {sections.goals && sections.goals.length > 0 && (
            <section>
              <h3 className="text-lg font-semibold text-zinc-50 mb-3">Goals & Constraints</h3>
              <ul className="space-y-2">
                {sections.goals.map((goal, i) => (
                  <li key={i} className="flex items-start gap-2 text-zinc-400">
                    <span className="text-sky-400 mt-1 flex-shrink-0">›</span>
                    {goal}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {project.subsystems && project.subsystems.length > 0 && (
            <section>
              <h3 className="text-lg font-semibold text-zinc-50 mb-4">How It's Built</h3>
              <SubsystemsAccordion items={project.subsystems} />
            </section>
          )}
        </div>
      )}

      {/* PCB Views */}
      {active === 'pcb' && hasPCB && (
        <PCBTabViewer project={project} />
      )}

      {/* Gallery */}
      {active === 'gallery' && hasGallery && (
        <ProjectGallery images={project.images} groups={project.galleryGroups} title={project.title} />
      )}

      {/* Project Report(s) */}
      {active === 'report' && hasReport && (
        <div className="space-y-4">
          {reportList.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {reportList.map((r, i) => (
                <button
                  key={r.url}
                  onClick={() => setActiveReport(i)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                    activeReport === i
                      ? 'bg-sky-400 text-zinc-950 border-sky-400'
                      : 'bg-zinc-800 border-zinc-700 text-zinc-300 hover:border-sky-400 hover:text-sky-400'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          )}
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-zinc-400">
              {reportList.length > 1 ? reportList[activeReport].label : 'Full project report'} - use the controls below to scroll through all pages.
            </p>
            <a
              href={reportList[activeReport].url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-800 border border-zinc-700 text-zinc-300 text-sm rounded-lg hover:border-sky-400 hover:text-sky-400 transition-colors flex-shrink-0"
            >
              Open PDF <ExternalLink size={12} />
            </a>
          </div>
          <div className="rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900">
            <iframe
              key={reportList[activeReport].url}
              src={reportList[activeReport].url}
              title={reportList[activeReport].label}
              className="w-full"
              style={{ height: '72vh', minHeight: 520 }}
            />
          </div>
        </div>
      )}
    </div>
  )
}
