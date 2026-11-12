import { getIcon } from '../utils/fileIcons'

function Tab({ active, onClick, children }) {
  return (
    <div
      className="flex items-center gap-2 px-3 py-2 text-[12.5px] border-r border-border cursor-pointer whitespace-nowrap"
      style={{
        background: active ? '#1b1c22' : 'transparent',
        color: active ? '#d7dae0' : '#767b8a',
        boxShadow: active ? 'inset 0 2px 0 #d8a657' : 'none',
      }}
      onClick={onClick}
    >
      {children}
    </div>
  )
}

export default function TabBar({ tabs, activeTab, onSelect, onClose }) {
  return (
    <div className="flex min-h-[37px] overflow-x-auto bg-tab border-b border-border shrink-0">
      {tabs.map((t) => {
        const { Icon, className } = getIcon(t.label, false, false)
        return (
          <Tab key={t.id} active={activeTab === t.id} onClick={() => onSelect(t.id)}>
            <Icon size={14} className={`shrink-0 ${className}`} />
            <span>{t.label}</span>
            <button
              className="text-faint hover:text-rust hover:bg-white/10 rounded px-1 leading-none"
              aria-label={`Close ${t.label}`}
              onClick={(e) => {
                e.stopPropagation()
                onClose(t.id)
              }}
            >
              ×
            </button>
          </Tab>
        )
      })}
    </div>
  )
}
