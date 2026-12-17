import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { useLanguage } from '../i18n'
import { useView } from '../view'

// Small sign in the corner of Home that says there's more below. It's only there while the
// visitor is at the top, and clicking it goes down too.
export default function ScrollCue({ scrollRef, onClick }) {
  const { t } = useLanguage()
  const { simple } = useView()
  const [atTop, setAtTop] = useState(true)

  useEffect(() => {
    const root = scrollRef.current
    const check = () => setAtTop(root.scrollTop < 40)
    check() // Home can reopen halfway down, where it was left
    root.addEventListener('scroll', check, { passive: true })
    return () => root.removeEventListener('scroll', check)
  }, [scrollRef])

  return (
    <button
      type="button"
      // higher in the code view, to leave room for the terminal's hint
      className={`absolute right-5 flex items-center gap-1.5 rounded px-2 py-1.5 text-[13px] text-ink/70 transition-opacity duration-500 hover:text-ink ${
        simple ? 'bottom-4' : 'bottom-14'
      } ${atTop ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      tabIndex={atTop ? 0 : -1}
      aria-hidden={!atTop}
      onClick={onClick}
    >
      {t.moreBelow}
      <ChevronDown size={16} className="text-gold motion-safe:animate-[nudge_2.2s_ease-in-out_infinite]" />
    </button>
  )
}
