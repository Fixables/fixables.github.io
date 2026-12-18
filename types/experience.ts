export type ExperienceType = 'work' | 'education' | 'design-team' | 'volunteer'

export interface HighlightGroup {
  title: string
  badge?: string
  items: string[]
}

export interface ExperienceEntry {
  id: string
  type: ExperienceType
  organization: string
  role: string
  location: string
  startDate: string
  endDate: string | 'Present'
  overview: string
  projects?: { slug: string; title: string }[]
  highlights?: string[]
  highlightGroups?: HighlightGroup[]
  tags?: string[]
  logo?: string
  logoUrl?: string
  scholarship?: {
    amount: string
    description: string
  }
}
