import type { ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import type { ProjectData } from '@/types/project'
import FigureViewer from './FigureViewer'
import SubsystemsAccordion from './SubsystemsAccordion'

const disclosure = 'rounded-xl border border-zinc-800 bg-zinc-900'
const control = 'cursor-pointer p-5 text-sky-400 hover:text-sky-300'

const criteria = [
  ['Rated torque', '28.33%'],
  ['Peak torque', '31.67%'],
  ['Size', '15%'],
  ['Weight', '16.67%'],
  ['Price', '8.33%'],
]

// Relative scores from the Phase 1 motor selection matrix, ordered by weighted score.
const motors = [
  ['GL40 KV70', 5, 5, 2, 2, 5, '4.05'],
  ['AK40-10 V3.0', 6, 6, 1, 1, 1, '4.00'],
  ['GL35 KV100', 4, 4, 3, 3, 3, '3.60'],
  ['GL30 KV290', 2, 3, 5, 6, 4, '3.60'],
  ['FIT0441', 1, 2, 6, 5, 6, '3.15'],
  ['ROB-27478', 3, 1, 4, 4, 2, '2.60'],
]

function MotorComparison() {
  return (
    <details className={disclosure}>
      <summary className={control}>Compare motors</summary>
      <p className="px-5 pb-4 text-sm text-zinc-400">
        We ranked six motors from 1 to 6 on each criterion. Higher scores are better.
        Each percentage is the weight we used to calculate the total.
      </p>
      <div className="pb-3">
        <table aria-label="Motor selection scores" className="w-full text-sm text-center tabular-nums">
          <thead className="sr-only sm:not-sr-only text-zinc-400">
            <tr>
              <th scope="col">Motor</th>
              {criteria.map(([label, weight]) => (
                <th key={label} scope="col" className="p-2 font-medium">
                  {label}
                  <span className="block text-xs">{weight}</span>
                </th>
              ))}
              <th scope="col" className="pr-3">Total</th>
            </tr>
          </thead>
          <tbody>
            {motors.map(([motor, ...scores], index) => (
              <tr key={motor} className={`grid grid-cols-5 gap-y-3 px-2 py-4 sm:table-row border-t border-zinc-800 ${index === 0 ? 'text-sky-300' : ''}`}>
                <th scope="row" className="col-span-3 pl-2 sm:px-3 sm:py-3 text-left whitespace-nowrap">{motor}</th>
                {criteria.map(([label, weight], i) => (
                  <td key={label} className="flex flex-col gap-1 sm:table-cell">
                    <span aria-hidden="true" className="text-xs text-zinc-400 sm:hidden">
                      <span className="block min-h-8">{label}</span>{weight}
                    </span>
                    {scores[i]}
                  </td>
                ))}
                <td className="row-start-1 col-start-4 col-span-2 text-right sm:text-center pr-3 font-semibold">
                  <span className="sm:hidden">Total </span>{scores[criteria.length]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  )
}

function Panel({ title, hint, open, children }: { title: string; hint?: string; open?: boolean; children: ReactNode }) {
  return (
    <details open={open} className={`${disclosure} group/panel overflow-hidden`}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 hover:bg-zinc-800/60 focus-visible:outline-sky-400 focus-visible:-outline-offset-2 [&::-webkit-details-marker]:hidden">
        <span>
          <span className="block text-lg font-semibold text-zinc-50">{title}</span>
          {hint && <span className="block text-sm text-zinc-400 group-open/panel:hidden">{hint}</span>}
        </span>
        <ChevronDown aria-hidden size={20} className="shrink-0 text-sky-400 transition-transform group-open/panel:rotate-180" />
      </summary>
      <div className="border-t border-zinc-800 p-5 space-y-5">{children}</div>
    </details>
  )
}

function Note({ title, text }: { title: string; text: string | string[] }) {
  return (
    <section>
      <h3 className="mb-2 font-semibold text-zinc-100">{title}</h3>
      {Array.isArray(text) ? (
        <ul className="list-disc pl-5 marker:text-sky-400 space-y-2">
          {text.map(item => <li key={item}>{item}</li>)}
        </ul>
      ) : <p>{text}</p>}
    </section>
  )
}

export default function ProjectOverview({ project }: { project: ProjectData }) {
  const { sections, study, subsystems, specs, lessons, process } = project
  const contributions = study?.contributions ?? sections.contributions
  const captures = study?.captures
  const extraFigures = captures && (
    <section className="space-y-3">
      <h3 className="font-semibold text-zinc-100">{captures.label}</h3>
      {captures.figures.map(figure => <FigureViewer key={figure.src} {...figure} />)}
    </section>
  )
  return (
    <div className="space-y-3 text-zinc-300 leading-relaxed [overflow-wrap:anywhere]">
      <Panel title="Overview" open>
        {sections.excerpt && (
          <figure className="border-l-2 border-sky-400 pl-4">
            <blockquote className="space-y-3 italic">
              {sections.excerpt.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </blockquote>
            <figcaption className="mt-3 text-sm text-sky-300">— {sections.excerpt.author}</figcaption>
          </figure>
        )}
        {sections.overview?.split('\n\n').map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        {contributions && <Note title="My contribution" text={contributions} />}
        {study?.reportPages && (
          <p className="text-sm text-zinc-400">
            Screenshots and results from my UBC ELEC 451 lab group’s combined report (PDF pages {study.reportPages}).
          </p>
        )}
      </Panel>
      <Panel title="Design" hint={subsystems?.map(item => item.label).join(' · ') ?? study?.design[0].title}>
        {sections.problem && <Note title="The challenge" text={sections.problem} />}
        {!!sections.goals?.length && <Note title="Goals and constraints" text={sections.goals} />}
        {study?.design.map(note => <Note key={note.title} {...note} />)}
        {subsystems?.length ? <SubsystemsAccordion items={subsystems} /> : (
          sections.designDecisions && <Note title="Design decisions" text={sections.designDecisions} />
        )}
        {project.slug === 'hetra' && <MotorComparison />}
        {captures?.section === 'design' && extraFigures}
      </Panel>
      <Panel title={project.status === 'Ongoing' ? 'Test plan' : 'Testing and results'}>
        {study?.testing.map(note => <Note key={note.title} {...note} />)}
        {sections.challenges && <Note title="Integration" text={sections.challenges} />}
        {sections.validation && <Note title="Method" text={sections.validation} />}
        {sections.results && <Note title="Outcome" text={sections.results} />}
        {captures?.section === 'testing' && extraFigures}
      </Panel>
      {!!process?.length && (
        <Panel title="Process">
          {process.map(step => <Note key={step.title} title={step.title} text={step.description} />)}
        </Panel>
      )}
      {!!specs?.length && (
        <Panel title="Specifications">
          <dl className="divide-y divide-zinc-800 text-sm">
            {specs.map(({ label, value }) => (
              <div className="grid gap-1 py-3 sm:grid-cols-3 sm:gap-4" key={label}>
                <dt className="text-zinc-400">{label}</dt>
                <dd className="sm:col-span-2 break-words">{value}</dd>
              </div>
            ))}
          </dl>
        </Panel>
      )}
      {!!lessons?.length && (
        <Panel title="Lessons learned">
          <ul className="list-disc pl-5 marker:text-sky-400 space-y-3">
            {lessons.map(lesson => <li key={lesson}>{lesson}</li>)}
          </ul>
        </Panel>
      )}
    </div>
  )
}
