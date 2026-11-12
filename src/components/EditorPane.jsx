import GamePane from './GamePane'
import LandingPage from './LandingPage'
import { getNode } from '../utils/fsHelpers'

function FileView({ content }) {
  const lines = content.split('\n')
  return (
    <div className="flex min-h-full text-[13px] leading-6">
      <div className="text-right text-faint bg-black/20 border-r border-border px-2.5 py-3.5 select-none">
        {lines.map((_, i) => (
          <div key={i}>{i + 1}</div>
        ))}
      </div>
      <pre className="m-0 px-4 py-3.5 whitespace-pre-wrap break-words flex-1">{content}</pre>
    </div>
  )
}

export default function EditorPane({ activeTab, tabs, fsRoot, onOpenFile }) {
  const tab = tabs.find((t) => t.id === activeTab)
  const gameTab = tabs.find((t) => getNode(fsRoot, t.path)?.kind === 'game')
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
      {tab && !showingGame && <FileView content={getNode(fsRoot, tab.path)?.content ?? ''} />}
      {/* nothing open: the landing page (hero / whoami / contact) over the grid */}
      {!tab && <LandingPage onOpenFile={onOpenFile} />}
    </div>
  )
}
