import { Code, Eye } from 'lucide-react'
import { useLanguage } from '../i18n'
import { useView } from '../view'

// Switches between the code view and the simple one. It names the view you'd go to.
export default function ViewToggle({ className = '' }) {
  const { t } = useLanguage()
  const { simple, setSimple } = useView()
  const Icon = simple ? Code : Eye
  return (
    <button
      type="button"
      className={`shrink-0 items-center gap-2 whitespace-nowrap text-[12.5px] text-ink hover:text-gold focus-visible:bg-white/10 focus-visible:outline-none ${className}`}
      onClick={() => setSimple(!simple)}
    >
      <Icon size={15} className="text-gold" /> {simple ? t.viewCode : t.viewSimple}
    </button>
  )
}
