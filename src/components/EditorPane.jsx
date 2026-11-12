import GamePane from './GamePane'

function getContent(fsRoot, pathArr) {
  let node = fsRoot
  for (const seg of pathArr) node = node.children[seg]
  return node.content
}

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

export default function EditorPane({ activeTab, tabs, fsRoot }) {
  const isGame = activeTab === 'game'
  const tab = tabs.find((t) => t.id === activeTab)

  return (
    <div className="flex-1 overflow-auto bg-editor relative">
      <div className={isGame ? 'block h-full' : 'hidden'}>
        <GamePane />
      </div>
      {!isGame && tab && <FileView content={getContent(fsRoot, tab.path)} />}
    </div>
  )
}
