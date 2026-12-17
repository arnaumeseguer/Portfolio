import BrowserPane from './BrowserPane'
import GamePane from './GamePane'
import LandingPage from './LandingPage'
import SimplePage from './SimplePage'
import { getNode } from '../utils/fsHelpers'
import { linkify } from '../utils/linkify'
import { useScrollMemory } from '../utils/useScrollMemory'
import { useView } from '../view'

function FileView({ id, content }) {
  const lines = content.split('\n')
  const scrollRef = useScrollMemory(`code:${id}`)
  return (
    // One row per line, so the numbers stay aligned when a long line wraps.
    <div ref={scrollRef} className="h-full overflow-y-auto">
      <div className="relative min-h-full py-3.5 font-mono text-[13.5px] leading-6">
        <div className="absolute inset-y-0 left-0 w-11 border-r border-border" aria-hidden="true" />
        {lines.map((line, i) => (
          <div key={i} className="relative flex">
            <span className="w-11 shrink-0 select-none pr-2.5 text-right text-faint" aria-hidden="true">
              {i + 1}
            </span>
            <span
              className={`min-w-0 max-w-[90ch] flex-1 whitespace-pre-wrap break-words px-4 ${
                line.startsWith('#') ? 'font-semibold text-gold' : line.startsWith('>') ? 'text-dim' : ''
              }`}
            >
              {line ? linkify(line) : '\u00a0'}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function EditorPane({ activeTab, tabs, fsRoot, onOpenFile, goTo, onArrived }) {
  const { simple } = useView()
  const tab = tabs.find((t) => t.id === activeTab)
  const node = tab && getNode(fsRoot, tab.path)
  const kindOf = (t) => getNode(fsRoot, t.path)?.kind
  const gameTab = tabs.find((t) => kindOf(t) === 'game')
  const showingGame = Boolean(gameTab) && gameTab.id === activeTab

  return (
    <div className="flex-1 overflow-auto bg-editor relative">
      {/* The game stays mounted while its tab is open (so switching tabs keeps your run),
          and unmounts when the tab is closed, which resets it. */}
      {gameTab && (
        <div className={showingGame ? 'block h-full' : 'hidden'}>
          <GamePane />
        </div>
      )}
      {/* Same for sites: each one keeps its place and its session until its tab is closed. */}
      {tabs
        .filter((t) => kindOf(t) === 'browser')
        .map((t) => {
          const { title, url, note, download } = getNode(fsRoot, t.path)
          return (
            <div key={t.id} className={t.id === activeTab ? 'h-full' : 'hidden'}>
              <BrowserPane title={title} url={url} note={note} download={download} />
            </div>
          )
        })}
      {node?.view && simple && <SimplePage key={tab.id} id={`simple:${tab.id}`} view={node.view} />}
      {node && !node.kind && !simple && <FileView key={tab.id} id={tab.id} content={node.content} />}
      {/* Home tab: the landing page over the grid */}
      {!tab && <LandingPage onOpenFile={onOpenFile} target={goTo} onReached={onArrived} />}
    </div>
  )
}
