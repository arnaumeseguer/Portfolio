import { Folder, FolderOpen, FileText, FileJson, File, Gamepad2 } from 'lucide-react'

// lucide-react doesn't ship a dedicated "PDF logo" glyph, so .pdf reuses the
// document icon in red — the same shape+color convention most file
// explorers fall back on. Add more cases here as you add file types.
export function getIcon(name, isDir, isOpen) {
  if (isDir) {
    return { Icon: isOpen ? FolderOpen : Folder, className: 'text-gold' }
  }
  const ext = name.includes('.') ? name.split('.').pop().toLowerCase() : ''
  switch (ext) {
    case 'md':
      return { Icon: FileText, className: 'text-sage' }
    case 'json':
      return { Icon: FileJson, className: 'text-skyblue' }
    case 'txt':
      return { Icon: FileText, className: 'text-dim' }
    case 'pdf':
      return { Icon: FileText, className: 'text-rust' }
    case 'world':
      return { Icon: Gamepad2, className: 'text-gold' }
    default:
      return { Icon: File, className: 'text-dim' }
  }
}
