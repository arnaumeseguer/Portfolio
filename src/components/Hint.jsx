import { useState } from 'react'
import { X } from 'lucide-react'

// Remembers that a hint was closed, so it doesn't bother the same visitor again.
export function useHint(storageKey) {
  const [done, setDone] = useState(() => {
    try {
      return localStorage.getItem(storageKey) === '1'
    } catch {
      return false
    }
  })
  function dismiss() {
    setDone(true)
    try {
      localStorage.setItem(storageKey, '1')
    } catch {
      /* storage unavailable: the hint shows again on the next visit */
    }
  }
  return [!done, dismiss]
}

// Small bubble that points at a button. `className` places the bubble, `arrow` its tip.
export default function Hint({ text, closeLabel, onOpen, onClose, className, arrow }) {
  return (
    <div className={`absolute z-10 flex items-center rounded bg-gold text-black shadow-lg ${className}`}>
      <span className={`absolute h-2.5 w-2.5 rotate-45 bg-gold ${arrow}`} aria-hidden="true" />
      <button type="button" className="relative py-2 pl-3 pr-1.5 text-left text-[13px] font-semibold" onClick={onOpen}>
        {text}
      </button>
      <button
        type="button"
        className="relative mr-1 rounded p-1.5 hover:bg-black/15"
        aria-label={closeLabel}
        onClick={onClose}
      >
        <X size={13} />
      </button>
    </div>
  )
}
