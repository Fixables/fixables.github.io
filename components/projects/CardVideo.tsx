'use client'

import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import type { ProjectData } from '@/types/project'

type CardVideoProps = NonNullable<ProjectData['previewVideo']> & { poster: string }

export default function CardVideo({ src, alt, label, poster }: CardVideoProps) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [manual, setManual] = useState<boolean>()

  useEffect(() => {
    const video = ref.current!
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    function syncPlayback() {
      if (visible && (manual ?? !motion.matches)) {
        video.play().catch(() => setPlaying(false))
      } else {
        video.pause()
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      syncPlayback()
    })
    observer.observe(video)
    motion.addEventListener('change', syncPlayback)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', syncPlayback)
    }
  }, [manual])

  return (
    <>
      <video ref={ref} poster={poster} src={src} muted loop playsInline preload="none"
        aria-label={alt} className="h-full w-full object-cover"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <span className="absolute bottom-3 left-3 rounded bg-black/75 px-2 py-1 text-xs text-white">{label}</span>
      <button type="button" aria-label={playing ? 'Pause preview' : 'Play preview'}
        onClick={() => setManual(!playing)}
        className="absolute right-2 bottom-2 z-10 grid size-11 place-items-center rounded-full bg-black/70 text-white hover:bg-black/90">
        {playing ? <Pause size={17} /> : <Play size={17} />}
      </button>
    </>
  )
}
