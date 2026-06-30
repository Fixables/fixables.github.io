'use client'

import { useState } from 'react'
import { X, ChevronLeft, ChevronRight, Play } from 'lucide-react'
import type { GalleryGroup } from '@/types/project'

interface FlatItem {
  src: string
  caption?: string
  group?: string
}

interface ProjectGalleryProps {
  images?: string[]
  groups?: GalleryGroup[]
  title: string
}

function isVideo(src: string) {
  return /\.(mp4|webm|mov)$/i.test(src)
}

export default function ProjectGallery({ images, groups, title }: ProjectGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  // Build a flat, ordered list so the lightbox can page across every group.
  const useGroups = !!(groups && groups.length > 0)
  const flat: FlatItem[] = useGroups
    ? groups!.flatMap((g) => g.items.map((it) => ({ src: it.src, caption: it.caption, group: g.label })))
    : (images ?? []).map((src) => ({ src }))

  if (flat.length === 0) return null

  const prev = () => setLightboxIndex((i) => (i !== null ? (i - 1 + flat.length) % flat.length : null))
  const next = () => setLightboxIndex((i) => (i !== null ? (i + 1) % flat.length : null))

  // Map a group-local item back to its index in the flat list.
  const flatIndexOf = (src: string, caption?: string) =>
    flat.findIndex((f) => f.src === src && f.caption === caption)

  function Thumb({ item, index }: { item: FlatItem; index: number }) {
    return (
      <button
        onClick={() => setLightboxIndex(index)}
        className="group/thumb text-left"
        aria-label={`View ${isVideo(item.src) ? 'video' : 'image'} ${index + 1}`}
      >
        <div className="relative aspect-video bg-zinc-800 rounded-lg overflow-hidden border border-zinc-800 hover:border-sky-400/60 transition-colors">
          {isVideo(item.src) ? (
            <>
              <video src={item.src} preload="metadata" muted className="w-full h-full object-cover" />
              <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <Play size={18} className="text-white fill-white ml-0.5" />
                </div>
              </div>
            </>
          ) : (
            <img
              src={item.src}
              alt={item.caption ?? `${title} - photo ${index + 1}`}
              className="w-full h-full object-cover group-hover/thumb:opacity-90 transition-opacity"
            />
          )}
        </div>
        {item.caption && (
          <p className="mt-2 text-xs text-zinc-500 leading-snug">{item.caption}</p>
        )}
      </button>
    )
  }

  return (
    <>
      {useGroups ? (
        <div className="space-y-10">
          {groups!.map((g) => (
            <section key={g.label}>
              <div className="mb-4">
                <h3 className="text-base font-semibold text-zinc-100">{g.label}</h3>
                {g.description && <p className="text-sm text-zinc-500 mt-1">{g.description}</p>}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-3 gap-y-5">
                {g.items.map((it) => {
                  const idx = flatIndexOf(it.src, it.caption)
                  return <Thumb key={it.src} item={{ src: it.src, caption: it.caption, group: g.label }} index={idx} />
                })}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {flat.map((it, i) => (
            <Thumb key={it.src + i} item={it} index={i} />
          ))}
        </div>
      )}

      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            onClick={(e) => { e.stopPropagation(); prev() }}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-sky-400 transition-colors"
            aria-label="Previous"
          >
            <ChevronLeft size={32} />
          </button>
          <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <div className="bg-zinc-900 rounded-lg overflow-hidden aspect-video flex items-center justify-center">
              {isVideo(flat[lightboxIndex].src) ? (
                <video
                  key={flat[lightboxIndex].src}
                  src={flat[lightboxIndex].src}
                  controls
                  autoPlay
                  className="w-full h-full"
                />
              ) : (
                <img
                  src={flat[lightboxIndex].src}
                  alt={flat[lightboxIndex].caption ?? `${title} - photo ${lightboxIndex + 1}`}
                  className="w-full h-full object-contain"
                />
              )}
            </div>
            <div className="text-center mt-3 space-y-0.5">
              {flat[lightboxIndex].caption && (
                <p className="text-zinc-200 text-sm">{flat[lightboxIndex].caption}</p>
              )}
              <p className="text-zinc-500 text-xs">
                {flat[lightboxIndex].group ? `${flat[lightboxIndex].group} · ` : ''}
                {lightboxIndex + 1} / {flat.length}
              </p>
            </div>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); next() }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-sky-400 transition-colors"
            aria-label="Next"
          >
            <ChevronRight size={32} />
          </button>
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 text-white hover:text-sky-400 transition-colors"
            aria-label="Close"
          >
            <X size={24} />
          </button>
        </div>
      )}
    </>
  )
}
