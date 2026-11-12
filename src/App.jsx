import { useEffect, useState } from 'react'
import { Menu } from 'lucide-react'
import { fsRoot } from './data/filesystem'
import Sidebar from './components/Sidebar'
import TabBar from './components/TabBar'
import EditorPane from './components/EditorPane'
import Terminal from './components/Terminal'
import FloatingWindow from './components/FloatingWindow'

export default function App() {
  const [expandedPaths, setExpandedPaths] = useState(new Set())
  // Nothing open on first load, so visitors land on the landing page.
  const [tabs, setTabs] = useState([])
  const [activeTab, setActiveTab] = useState(null) // null = nothing open → landing page
  const [currentPath, setCurrentPath] = useState([])
  const [mobileOpen, setMobileOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [windows, setWindows] = useState([]) // {id, title, content, x, y, z}

  // Ctrl/Cmd+B folds the sidebar, like VS Code.
  useEffect(() => {
    function onKey(e) {
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'b') {
        e.preventDefault()
        setSidebarCollapsed((v) => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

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
    const idx = tabs.findIndex((t) => t.id === id)
    const remaining = tabs.filter((t) => t.id !== id)
    setTabs(remaining)
    if (activeTab === id) {
      // focus the neighbouring tab, or fall back to the empty grid
      setActiveTab(remaining.length ? remaining[Math.min(idx, remaining.length - 1)].id : null)
    }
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
        collapsed={sidebarCollapsed}
        onToggleCollapsed={() => setSidebarCollapsed((v) => !v)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex-1 flex flex-col min-h-0">
          <TabBar tabs={tabs} activeTab={activeTab} onSelect={setActiveTab} onClose={closeTab} />
          <EditorPane activeTab={activeTab} tabs={tabs} fsRoot={fsRoot} onOpenFile={openFile} />
        </div>
        <Terminal
          fsRoot={fsRoot}
          currentPath={currentPath}
          setCurrentPath={setCurrentPath}
          setExpandedPaths={setExpandedPaths}
          onCatFile={openWindow}
          onOpenFile={openFile}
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
