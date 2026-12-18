export type ExperienceType = 'work' | 'education' | 'design-team' | 'volunteer'

export interface HighlightGroup {
  title: string
  projectSlug?: string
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
