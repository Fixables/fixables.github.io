export type ProjectCategory = 'firmware' | 'pcb' | 'embedded' | 'software' | 'robotics' | 'power-electronics'

// Display labels for categories (Title Case, matches the filter buttons)
export const categoryLabels: Record<ProjectCategory, string> = {
  firmware: 'Firmware',
  pcb: 'PCB Design',
  embedded: 'Embedded',
  software: 'Software',
  robotics: 'Robotics',
  'power-electronics': 'Power Electronics',
}

export interface SpecEntry {
  label: string
  value: string
}

export interface ProcessStep {
  title: string
  description: string
}

export interface ProjectLink {
  label: string
  url: string
}

export interface ProjectSections {
  overview?: string
  excerpt?: { paragraphs: string[]; author: string }
  contributions?: string[]
  problem?: string
  goals?: string[]
  designDecisions?: string
  schematicHighlights?: string
  pcbHighlights?: string
  validation?: string
  challenges?: string
  results?: string
}

export interface PCBLayer {
  name: string           // e.g. 'F.Cu'
  label: string          // e.g. 'Top Copper'
  url: string            // path to PNG in /public
  color: string          // hex tint - applied via CSS filter + mix-blend-mode
  defaultVisible: boolean
}

export interface BOMEntry {
  ref: string            // e.g. 'R1', 'U2'
  value: string          // e.g. '10kΩ', 'STM32F4'
  footprint: string      // e.g. '0402', 'SOIC-8'
  qty: number
  note?: string
}

export interface FabStats {
  layers: number
  dimensions: string     // e.g. '65 × 45 mm'
  minTrace?: string      // e.g. '0.2 mm'
  minVia?: string        // e.g. '0.3 mm drill'
  surface?: string       // e.g. 'HASL', 'ENIG'
  manufacturer?: string  // e.g. 'JLCPCB'
}

export interface Subsystem {
  label: string           // e.g. 'Hardware', 'Firmware', 'Mechanical', 'Testing'
  icon: string            // lucide icon name: 'CircuitBoard' | 'Cpu' | 'Wrench' | 'FlaskConical' | 'Layers'
  summary: string         // one-line description shown in collapsed state
  body: string            // full text shown when expanded (paragraphs split on "\n\n")
  tags?: string[]         // tech tags for this discipline
  defaultOpen?: boolean   // first item defaults to true
  image?: string          // optional lead image shown at the top of the expanded card
  imageCaption?: string   // optional caption under the lead image
  reportUrl?: string      // optional PDF - renders a "Download Design Report" button at the end of the card
}

export interface PCBLayerGroup {
  label: string      // e.g. 'H-Bridge PCB'
  layers: PCBLayer[]
}

export interface Model3DEntry {
  label: string      // e.g. 'Assembly', 'H-Bridge PCB'
  url: string        // path to .glb or .obj
}

export interface GalleryItem {
  src: string        // path to image/video in /public
  caption?: string   // shown under the thumbnail and in the lightbox
}

export interface GalleryGroup {
  label: string          // category heading, e.g. 'Build & Demo'
  description?: string    // optional one-line blurb under the heading
  items: GalleryItem[]
}

export interface ProjectFigure {
  src: string
  label?: string
  alt: string
  caption: string
}

export interface ProjectStudy {
  heading?: string
  figures: [ProjectFigure, ...ProjectFigure[]]
  contributions: string[]
  design: { title: string; text: string | string[] }[]
  testing: { title: string; text: string }[]
  captures?: { section: 'design' | 'testing'; label: string; figures: ProjectFigure[] }
  reportPages?: string
}

export interface ProjectData {
  slug: string
  title: string
  tagline: string
  category: ProjectCategory             // primary category (cover fallback, sort)
  categories?: ProjectCategory[]        // all categories - drives filter + badges when present
  tags: string[]
  date: string
  status?: string          // e.g. 'Ongoing' | 'Complete' | 'On Hold'
  role?: string            // e.g. 'Solo - hardware, firmware, mechanical'
  featured: boolean
  coverImage: string
  previewVideo?: { src: string; alt: string; label: string }
  images: string[]
  model3d?: string         // single model path (backward compat)
  models3d?: Model3DEntry[] // multiple named models - overrides model3d when present
  galleryGroups?: GalleryGroup[] // categorized, captioned gallery - overrides flat images in the Gallery tab when present
  logo?: string
  logoUrl?: string
  summary: string
  sections: ProjectSections
  study?: ProjectStudy
  links: ProjectLink[]
  specs?: SpecEntry[]
  process?: ProcessStep[]
  lessons?: string[]
  // Multi-discipline breakdown (optional - only for complex projects)
  subsystems?: Subsystem[]
  // Embedded PDF report (single) or multiple named reports (shown as switchable buttons)
  reportUrl?: string
  reports?: ProjectLink[]
  // PCB viewer extras
  pcbLayers?: PCBLayer[]
  pcbLayerGroups?: PCBLayerGroup[]  // multiple PCBs, each with their own layers
  schematic?: string     // path to SVG, PNG, or PDF schematic (single; used as download if PDF)
  schematics?: string[]  // multiple schematic images - shown with prev/next nav
  bomData?: BOMEntry[]
  fabStats?: FabStats
}
