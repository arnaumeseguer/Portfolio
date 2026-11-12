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
    <div className="flex overflow-x-auto bg-tab border-b border-border shrink-0">
      <Tab active={activeTab === 'game'} onClick={() => onSelect('game')}>
        🎮 game.world
      </Tab>
      {tabs.map((t) => (
        <Tab key={t.id} active={activeTab === t.id} onClick={() => onSelect(t.id)}>
          <span>{t.label}</span>
          <button
            className="text-faint hover:text-rust hover:bg-white/10 rounded px-1 leading-none"
            onClick={(e) => {
              e.stopPropagation()
              onClose(t.id)
            }}
          >
            ×
          </button>
        </Tab>
      ))}
    </div>
  )
}
