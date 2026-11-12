import { useState } from 'react'
import { Menu } from 'lucide-react'
import { fsRoot } from './data/filesystem'
import Sidebar from './components/Sidebar'
import TabBar from './components/TabBar'
import EditorPane from './components/EditorPane'
import Terminal from './components/Terminal'
import FloatingWindow from './components/FloatingWindow'

export default function App() {
  const [expandedPaths, setExpandedPaths] = useState(new Set())
  const [tabs, setTabs] = useState([])
  const [activeTab, setActiveTab] = useState('game')
  const [currentPath, setCurrentPath] = useState([])
  const [mobileOpen, setMobileOpen] = useState(false)
  const [windows, setWindows] = useState([]) // {id, title, content, x, y, z}

  function toggleFolder(path) {
    setExpandedPaths((prev) => {
      const next = new Set(prev)
      next.has(path) ? next.delete(path) : next.add(path)
      return next
    })
  }

  function openFile(pathArr) {
    const id = pathArr.join('/')
    setTabs((prev) =>
      prev.find((t) => t.id === id) ? prev : [...prev, { id, label: pathArr[pathArr.length - 1], path: pathArr }]
    )
    setActiveTab(id)
    setMobileOpen(false)
  }

  function closeTab(id) {
    setTabs((prev) => {
      const remaining = prev.filter((t) => t.id !== id)
      if (activeTab === id) {
        setActiveTab(remaining.length ? remaining[remaining.length - 1].id : 'game')
      }
      return remaining
    })
  }

  function openWindow(filename, content) {
    const id = `${filename}-${Date.now()}`
    setWindows((prev) => {
      const offset = (prev.length % 6) * 26
      return [...prev, { id, title: filename, content, x: 100 + offset, y: 70 + offset, z: 10 + prev.length }]
    })
  }
  function closeWindow(id) {
    setWindows((prev) => prev.filter((w) => w.id !== id))
  }
  function focusWindow(id) {
    setWindows((prev) => {
      const maxZ = Math.max(0, ...prev.map((w) => w.z))
      return prev.map((w) => (w.id === id ? { ...w, z: maxZ + 1 } : w))
    })
  }
  function dragWindow(id, x, y) {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, x, y } : w)))
  }

  return (
    <div className="h-screen flex bg-app text-ink overflow-hidden">
      {/* No title bar by design — this floating button is the only chrome,
          and only appears on small screens to reveal the sidebar. */}
      <button
        className="md:hidden fixed top-3 left-3 z-30 bg-sidebar border border-border rounded px-2 py-1.5 text-[13px] flex items-center gap-1.5"
        onClick={() => setMobileOpen((v) => !v)}
      >
        <Menu size={14} /> Explorer
      </button>

      <Sidebar
        fsRoot={fsRoot}
        expandedPaths={expandedPaths}
        onToggle={toggleFolder}
        onOpenFile={openFile}
        mobileOpen={mobileOpen}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex-1 flex flex-col min-h-0">
          <TabBar tabs={tabs} activeTab={activeTab} onSelect={setActiveTab} onClose={closeTab} />
          <EditorPane activeTab={activeTab} tabs={tabs} fsRoot={fsRoot} />
        </div>
        <Terminal
          fsRoot={fsRoot}
          currentPath={currentPath}
          setCurrentPath={setCurrentPath}
          setExpandedPaths={setExpandedPaths}
          onCatFile={openWindow}
        />
      </div>

      {windows.map((w) => (
        <FloatingWindow
          key={w.id}
          id={w.id}
          title={w.title}
          content={w.content}
          position={{ x: w.x, y: w.y }}
          zIndex={w.z}
          onClose={closeWindow}
          onFocus={focusWindow}
          onDrag={dragWindow}
        />
      ))}
    </div>
  )
}
