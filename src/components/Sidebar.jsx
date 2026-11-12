import { sortedNames } from '../utils/fsHelpers'
import { getIcon } from '../utils/fileIcons'

function TreeNode({ node, pathArr, depth, expandedPaths, onToggle, onOpenFile }) {
  return (
    <ul className="list-none m-0 p-0">
      {sortedNames(node).map((name) => {
        const child = node.children[name]
        const fullPath = [...pathArr, name].join('/')
        const isDir = child.type === 'dir'
        const isOpen = expandedPaths.has(fullPath)
        const { Icon, className } = getIcon(name, isDir, isOpen)

        return (
          <li key={fullPath}>
            <div
              className="flex items-center gap-2 py-1 hover:bg-white/5 cursor-pointer select-none"
              style={{ paddingLeft: `${10 + depth * 16}px` }}
              onClick={() => (isDir ? onToggle(fullPath) : onOpenFile([...pathArr, name]))}
            >
              <Icon size={15} className={`shrink-0 ${className}`} />
              <span className="truncate text-[13px]">{name}</span>
            </div>
            {isDir && isOpen && (
              <TreeNode
                node={child}
                pathArr={[...pathArr, name]}
                depth={depth + 1}
                expandedPaths={expandedPaths}
                onToggle={onToggle}
                onOpenFile={onOpenFile}
              />
            )}
          </li>
        )
      })}
    </ul>
  )
}

export default function Sidebar({ fsRoot, expandedPaths, onToggle, onOpenFile, mobileOpen }) {
  return (
    <aside
      className={`w-[250px] shrink-0 bg-sidebar border-r border-border overflow-y-auto py-3
        fixed md:static inset-y-0 left-0 z-20 transition-transform
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
    >
      <div className="text-dim text-[11px] tracking-wide px-4 pb-2">EXPLORER</div>
      <div className="text-ink text-[12.5px] font-semibold px-4 pb-2 mb-1 border-b border-border">
        PORTFOLIO
      </div>
      <TreeNode
        node={fsRoot}
        pathArr={[]}
        depth={0}
        expandedPaths={expandedPaths}
        onToggle={onToggle}
        onOpenFile={onOpenFile}
      />
    </aside>
  )
}
