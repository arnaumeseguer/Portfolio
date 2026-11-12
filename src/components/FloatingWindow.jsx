import { useRef } from 'react'

export default function FloatingWindow({ id, title, content, position, zIndex, onClose, onFocus, onDrag }) {
  const dragState = useRef(null)

  function handleMouseMove(e) {
    if (!dragState.current) return
    const { startX, startY, originX, originY } = dragState.current
    onDrag(id, originX + (e.clientX - startX), originY + (e.clientY - startY))
  }
  function handleMouseUp() {
    dragState.current = null
    window.removeEventListener('mousemove', handleMouseMove)
    window.removeEventListener('mouseup', handleMouseUp)
  }
  function handleHeaderMouseDown(e) {
    onFocus(id)
    dragState.current = { startX: e.clientX, startY: e.clientY, originX: position.x, originY: position.y }
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)
  }

  return (
    <div
      className="fixed w-[min(420px,80vw)] max-h-[60vh] flex flex-col bg-editor border border-border rounded-md shadow-2xl overflow-hidden"
      style={{ left: position.x, top: position.y, zIndex }}
      onMouseDown={() => onFocus(id)}
    >
      <div
        className="flex items-center justify-between px-2.5 py-1.5 bg-tab border-b border-border text-[12px] text-dim cursor-grab active:cursor-grabbing"
        onMouseDown={handleHeaderMouseDown}
      >
        <span>{title}</span>
        <button
          className="text-faint hover:text-rust hover:bg-white/10 rounded px-1 leading-none"
          onClick={(e) => {
            e.stopPropagation()
            onClose(id)
          }}
        >
          ×
        </button>
      </div>
      <pre className="m-0 px-3.5 py-3 text-[12.5px] leading-relaxed overflow-auto whitespace-pre-wrap break-words">
        {content}
      </pre>
    </div>
  )
}
