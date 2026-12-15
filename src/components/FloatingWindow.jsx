import { useRef } from 'react'
import { X } from 'lucide-react'
import { linkify } from '../utils/linkify'
import { useLanguage } from '../i18n'

const clamp = (v, min, max) => Math.max(min, Math.min(max, v))

export default function FloatingWindow({ id, title, content, position, zIndex, onClose, onFocus, onDrag }) {
  const { t } = useLanguage()
  const drag = useRef(null)

  // Pointer events cover mouse, touch and pen. Capturing the pointer keeps the
  // drag going even when it moves faster than the window.
  function handlePointerDown(e) {
    if (e.target.closest('button')) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { startX: e.clientX, startY: e.clientY, originX: position.x, originY: position.y }
  }
  function handlePointerMove(e) {
    if (!drag.current) return
    const { startX, startY, originX, originY } = drag.current
    // keep part of the title bar on screen, so the window can always be grabbed again
    onDrag(
      id,
      clamp(originX + e.clientX - startX, -200, window.innerWidth - 80),
      clamp(originY + e.clientY - startY, 0, window.innerHeight - 40)
    )
  }
  function endDrag() {
    drag.current = null
  }

  return (
    <div
      role="dialog"
      aria-label={title}
      className="fixed flex max-h-[60vh] w-[min(460px,calc(100vw-32px))] flex-col overflow-hidden rounded-md border border-border bg-editor shadow-2xl"
      style={{ left: position.x, top: position.y, zIndex }}
      onPointerDown={() => onFocus(id)}
    >
      <div
        className="flex cursor-grab touch-none select-none items-center justify-between border-b border-border bg-[#1b1c22] py-1 pl-3 pr-1.5 text-[12px] text-dim active:cursor-grabbing"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <span>{title}</span>
        <button
          type="button"
          className="rounded p-1.5 text-dim hover:bg-white/10 hover:text-rust"
          aria-label={`${t.closeTab} ${title}`}
          onClick={() => onClose(id)}
        >
          <X size={14} />
        </button>
      </div>
      <pre className="m-0 overflow-auto whitespace-pre-wrap break-words px-3.5 py-3 text-[12.5px] leading-relaxed">
        {linkify(content)}
      </pre>
    </div>
  )
}
