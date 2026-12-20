import { useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { buildFs } from './data/filesystem'
import { useLanguage } from './i18n'
import { useView } from './view'
import Sidebar from './components/Sidebar'
import TabBar from './components/TabBar'
import EditorPane from './components/EditorPane'
import Terminal from './components/Terminal'
import FloatingWindow from './components/FloatingWindow'
import { getNode } from './utils/fsHelpers'
import { countPage } from './utils/analytics'
import { wakeServers } from './utils/wakeServers'

export default function App() {
  const { lang } = useLanguage()
  const { simple } = useView()
  const fsRoot = useMemo(() => buildFs(lang, simple), [lang, simple])
  const [expandedPaths, setExpandedPaths] = useState(new Set())
  // Nothing open on first load, so visitors land on the landing page.
  const [tabs, setTabs] = useState([])
  const [activeTab, setActiveTab] = useState(null) // null = nothing open → landing page
  const [currentPath, setCurrentPath] = useState([])
  const [mobileOpen, setMobileOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [windows, setWindows] = useState([]) // {id, title, path, x, y, z}
  // Where Home has to scroll to: { section }, a new object each time.
  const [goTo, setGoTo] = useState(null)

  // Free servers take a while to wake up, so they're called as soon as the site opens.
  useEffect(wakeServers, [])

  useEffect(() => countPage(window.location.pathname), [])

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

  // The simple view starts with the projects in sight.
  useEffect(() => {
    if (simple) setExpandedPaths((prev) => new Set(prev).add('projects'))
  }, [simple])

  // In the simple view, the files that are already in Home (`section` in filesystem.js) don't
  // have a tab. When changing to it, theirs close, and if one was in front, Home takes its place
  // at that point. Layout effect: it happens before the browser paints, so nothing flashes.
  useLayoutEffect(() => {
    if (!simple) return
    const sectionOf = (t) => getNode(fsRoot, t.path)?.section
    setTabs(tabs.filter((t) => !sectionOf(t)))
    const active = tabs.find((t) => t.id === activeTab)
    if (active && sectionOf(active)) goHome(sectionOf(active))
  }, [simple]) // only when the view changes: after that, openFile takes care of it

  function goHome(section) {
    setActiveTab(null)
    setGoTo({ section })
  }

  function toggleFolder(path) {
    setExpandedPaths((prev) => {
      const next = new Set(prev)
      next.has(path) ? next.delete(path) : next.add(path)
      return next
    })
  }

  function openFile(pathArr) {
    countPage(`/${lang}/${pathArr.join('/')}`)
    const section = simple && getNode(fsRoot, pathArr)?.section
    if (section) {
      goHome(section)
    } else {
      const id = pathArr.join('/')
      setTabs((prev) =>
        prev.some((t) => t.id === id) ? prev : [...prev, { id, label: pathArr[pathArr.length - 1], path: pathArr }]
      )
      setActiveTab(id)
    }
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

  function openWindow(pathArr) {
    const filename = pathArr[pathArr.length - 1]
    const id = `${filename}-${Date.now()}`
    setWindows((prev) => {
      const offset = (prev.length % 6) * 26
      // start closer to the edge on small screens, where 100px would push the window out of view
      const left = window.innerWidth < 768 ? 16 : 100
      const maxZ = Math.max(29, ...prev.map((w) => w.z))
      return [...prev, { id, title: filename, path: pathArr, x: left + offset, y: 70 + offset, z: maxZ + 1 }]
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
    <div className="h-dvh flex bg-app text-ink overflow-hidden">
      {/* On small screens the sidebar slides over the page; tapping outside closes it. */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-20 bg-black/70" aria-hidden="true" onClick={() => setMobileOpen(false)} />
      )}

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
          <TabBar
            fsRoot={fsRoot}
            tabs={tabs}
            activeTab={activeTab}
            onSelect={setActiveTab}
            onClose={closeTab}
            onOpenMenu={() => setMobileOpen(true)}
          />
          <EditorPane
            activeTab={activeTab}
            tabs={tabs}
            fsRoot={fsRoot}
            onOpenFile={openFile}
            goTo={goTo}
            onArrived={() => setGoTo(null)}
          />
        </div>
        <Terminal
          fsRoot={fsRoot}
          currentPath={currentPath}
          setCurrentPath={setCurrentPath}
          setExpandedPaths={setExpandedPaths}
          onCatFile={simple ? openFile : openWindow}
          onOpenFile={openFile}
          showHint={activeTab === null && !simple}
        />
      </div>

      {/* They show raw text, so the simple view hides them; they come back with the code view. */}
      {!simple &&
        windows.map((w) => (
          <FloatingWindow
            key={w.id}
            id={w.id}
            title={w.title}
            content={getNode(fsRoot, w.path)?.content ?? ''}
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
