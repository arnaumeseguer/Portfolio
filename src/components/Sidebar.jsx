import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { sortedNames } from '../utils/fsHelpers'
import { getIcon } from '../utils/fileIcons'
import { useLanguage } from '../i18n'
import { useView } from '../view'
import ViewToggle from './ViewToggle'

function TreeNode({ node, pathArr, depth, expandedPaths, onToggle, onOpenFile }) {
  const { simple } = useView()
  const names = (simple ? Object.keys(node.children) : sortedNames(node)).filter((n) => !node.children[n].hidden)
  return (
    <ul className="list-none m-0 p-0">
      {names.map((name) => {
        const child = node.children[name]
        const fullPath = [...pathArr, name].join('/')
        const isDir = child.type === 'dir'
        const isOpen = expandedPaths.has(fullPath)
        const { Icon, className } = getIcon(name, { isDir, isOpen, simple })

        return (
          <li key={fullPath}>
            <button
              type="button"
              aria-expanded={isDir ? isOpen : undefined}
              className="flex w-full items-center gap-2 py-1.5 md:py-1 text-left hover:bg-ink/5 focus-visible:bg-ink/10 focus-visible:outline-none select-none"
              style={{ paddingLeft: `${10 + depth * 16}px` }}
              onClick={() => (isDir ? onToggle(fullPath) : onOpenFile([...pathArr, name]))}
            >
              <Icon size={15} className={`shrink-0 ${className}`} />
              <span className={`truncate ${simple ? 'text-[14px]' : 'text-[13px]'}`}>{simple ? child.label : name}</span>
            </button>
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
  const { t } = useLanguage()
  const { simple } = useView()
  const label = collapsed ? t.showExplorer : t.hideExplorer
  const ToggleIcon = collapsed ? PanelLeftOpen : PanelLeftClose
  return (
    <aside
      className={`w-[250px] ${collapsed ? 'md:w-11' : 'md:w-[250px]'} shrink-0 bg-sidebar border-r border-border
        overflow-y-auto overflow-x-hidden py-3 fixed md:static inset-y-0 left-0 z-30 md:z-auto
        transition-[transform,width,visibility] duration-200 ease-out
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full invisible md:visible md:translate-x-0'}`}
    >
      <div className={`flex items-center justify-between px-4 pb-2 ${collapsed ? 'md:px-0 md:justify-center' : ''}`}>
        <span className={`text-dim text-[11px] tracking-wide ${collapsed ? 'md:hidden' : ''}`}>{simple ? t.contents : t.explorer.toUpperCase()}</span>
        <button
          className="hidden md:flex text-dim hover:text-ink hover:bg-ink/10 rounded p-1 -my-1"
          onClick={onToggleCollapsed}
          title={`${label} (Ctrl+B)`}
          aria-label={label}
          aria-expanded={!collapsed}
        >
          <ToggleIcon size={15} />
        </button>
      </div>
      <div className={collapsed ? 'md:hidden' : ''}>
        {!simple && (
          <div className="text-ink text-[12.5px] font-semibold px-4 pb-2 mb-1 border-b border-border">PORTFOLIO</div>
        )}
        <TreeNode
          node={fsRoot}
          pathArr={[]}
          depth={0}
          expandedPaths={expandedPaths}
          onToggle={onToggle}
          onOpenFile={onOpenFile}
        />
        {/* on big screens this button is in the top bar */}
        <ViewToggle className="mx-3 mt-4 flex rounded border border-border px-3 py-2 transition-colors hover:border-gold md:hidden" />
      </div>
    </aside>
  )
}
