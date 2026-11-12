import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'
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

// On desktop the sidebar folds down to a thin rail (Ctrl/Cmd+B or the button).
// On small screens it's the slide-in overlay controlled by `mobileOpen`, and folding doesn't apply.
export default function Sidebar({ fsRoot, expandedPaths, onToggle, onOpenFile, mobileOpen, collapsed, onToggleCollapsed }) {
  const ToggleIcon = collapsed ? PanelLeftOpen : PanelLeftClose
  return (
    <aside
      className={`w-[250px] ${collapsed ? 'md:w-11' : 'md:w-[250px]'} shrink-0 bg-sidebar border-r border-border
        overflow-y-auto overflow-x-hidden py-3 fixed md:static inset-y-0 left-0 z-20
        transition-[transform,width] duration-200 ease-out
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
    >
      <div className={`flex items-center justify-between px-4 pb-2 ${collapsed ? 'md:px-0 md:justify-center' : ''}`}>
        <span className={`text-dim text-[11px] tracking-wide ${collapsed ? 'md:hidden' : ''}`}>EXPLORER</span>
        <button
          className="hidden md:flex text-dim hover:text-ink hover:bg-white/10 rounded p-1 -my-1"
          onClick={onToggleCollapsed}
          title={collapsed ? 'Show explorer (Ctrl+B)' : 'Hide explorer (Ctrl+B)'}
          aria-label={collapsed ? 'Show explorer' : 'Hide explorer'}
          aria-expanded={!collapsed}
        >
          <ToggleIcon size={15} />
        </button>
      </div>
      <div className={collapsed ? 'md:hidden' : ''}>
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
      </div>
    </aside>
  )
}
