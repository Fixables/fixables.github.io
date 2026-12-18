'use client'

import { useRef, useState } from 'react'
import { Maximize2, X } from 'lucide-react'
import type { ProjectFigure } from '@/types/project'

export default function FigureViewer({ src, label, alt, caption }: ProjectFigure) {
  const dialog = useRef<HTMLDialogElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const [zoomed, setZoomed] = useState(false)

  function toggleSize() {
    setZoomed(!zoomed)
    if (!zoomed) viewport.current?.focus({ preventScroll: true })
  }

  return (
    <figure className="min-w-0">
      {label && <h2 className="mb-2 text-sm font-semibold text-zinc-100">{label}</h2>}
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`Enlarge figure. ${alt}`}
        onClick={() => dialog.current?.showModal()}
        className="block w-full rounded-xl overflow-hidden border border-zinc-700 bg-zinc-950 hover:border-sky-400 focus-visible:outline-sky-400"
      >
        <img src={src} alt={alt} className={`w-full ${label ? 'sm:aspect-[5/3] sm:object-contain sm:bg-white' : ''}`} />
        <span className="flex items-center justify-center gap-2 py-3 text-sm text-sky-400">
          <Maximize2 size={15} /> Enlarge figure
        </span>
      </button>
      <figcaption className="mt-3 text-sm text-zinc-400 leading-relaxed">{caption}</figcaption>
      <dialog
        ref={dialog}
        aria-label={label ?? alt}
        onClose={() => setZoomed(false)}
        className="m-auto w-[96vw] max-w-[96vw] max-h-[96dvh] rounded-xl bg-zinc-900 text-zinc-100 backdrop:bg-black/90"
      >
        <div className="sticky top-0 flex justify-end gap-2 p-2 bg-zinc-900">
          {label && <span className="mr-auto self-center pl-2 font-semibold text-sm">{label}</span>}
          <button type="button" onClick={toggleSize} aria-pressed={zoomed} className="shrink-0 rounded-lg bg-zinc-800 px-3 py-3 text-sm text-sky-400">
            {zoomed ? 'Fit to screen' : 'Full size'}
          </button>
          <button type="button" onClick={() => dialog.current?.close()} className="flex shrink-0 items-center gap-2 px-3 py-3 text-sm">
            <X size={18} /> Close
          </button>
        </div>
        <div
          ref={viewport}
          tabIndex={0}
          role="region"
          aria-label={zoomed ? 'Full-size figure. Use the arrow keys to pan.' : 'Figure viewport'}
          className="max-h-[70dvh] overflow-auto overscroll-contain bg-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sky-400"
        >
          <img src={src} alt={alt} loading="lazy" className={zoomed ? 'mx-auto max-w-none' : 'mx-auto max-h-[70dvh] object-contain'} />
        </div>
        <p className="p-4 text-sm leading-relaxed text-zinc-300">{caption}</p>
      </dialog>
    </figure>
  )
}
