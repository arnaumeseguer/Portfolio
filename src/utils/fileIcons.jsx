import {
  Briefcase,
  File,
  FileJson,
  FileText,
  Folder,
  FolderOpen,
  Gamepad2,
  Globe,
  Info,
  Mail,
  User,
  Wrench,
} from 'lucide-react'

// Without extensions, the simple view's icons say what's inside instead of the file type.
const SIMPLE_ICONS = {
  'about.md': User,
  'experience.md': Briefcase,
  'skills.json': Wrench,
  'contact.txt': Mail,
  'README.md': Info,
}

// lucide-react doesn't ship a dedicated "PDF logo" glyph, so .pdf reuses the
// document icon in red — the same shape+color convention most file
// explorers fall back on. Add more cases here as you add file types.
export function getIcon(name, { isDir = false, isOpen = false, simple = false } = {}) {
  if (isDir) {
    return { Icon: isOpen ? FolderOpen : Folder, className: 'text-gold' }
  }
  if (simple && SIMPLE_ICONS[name]) return { Icon: SIMPLE_ICONS[name], className: 'text-sage' }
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
    case 'web':
      return { Icon: Globe, className: 'text-skyblue' }
    default:
      return { Icon: File, className: 'text-dim' }
  }
}
