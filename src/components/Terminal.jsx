import { useEffect, useRef, useState } from 'react'
import { ChevronDown, ChevronUp, X } from 'lucide-react'
import { landing } from '../data/landing'
import { profile } from '../data/profile'
import { LANGS, useLanguage } from '../i18n'
import { useView } from '../view'
import { getNode, sortedNames, expandAncestors, resolvePath } from '../utils/fsHelpers'

const COMMANDS = ['cat', 'cd', 'clear', 'help', 'lang', 'ls', 'open', 'whoami']
// what each command's argument completes to (commands not listed take no argument)
const ARG_KINDS = { cd: 'dir', ls: 'dir', cat: 'file', open: 'file' }

const HINT_KEY = 'portfolio-terminal-hint'

function hintSeen() {
  try {
    return localStorage.getItem(HINT_KEY) === '1'
  } catch {
    return false
  }
}

// Little bubble pointing at the button that unfolds the terminal.
function TerminalHint({ text, closeLabel, onOpen, onClose }) {
  return (
    <div className="absolute bottom-full right-2 z-10 mb-2.5 flex items-center rounded bg-gold text-black shadow-lg">
      <button type="button" className="py-2 pl-3 pr-1.5 text-[13px] font-semibold" onClick={onOpen}>
        {text}
      </button>
      <button type="button" className="mr-1 rounded p-1.5 hover:bg-black/15" aria-label={closeLabel} onClick={onClose}>
        <X size={13} />
      </button>
      <span className="absolute -bottom-1 right-[9px] h-2.5 w-2.5 rotate-45 bg-gold" aria-hidden="true" />
    </div>
  )
}

export default function Terminal({
  fsRoot,
  currentPath,
  setCurrentPath,
  setExpandedPaths,
  onCatFile,
  onOpenFile,
  showHint,
}) {
  const { lang, setLang, t } = useLanguage()
  const { simple } = useView()
  // `key` lines are looked up when drawn, so the welcome follows the language
  const [lines, setLines] = useState([{ key: 'welcome', cls: 'text-dim' }])
  const [open, setOpen] = useState(false) // folded until the visitor opens it
  const [hintDone, setHintDone] = useState(hintSeen)
  const [input, setInput] = useState('')
  const [historyIdx, setHistoryIdx] = useState(0)
  const historyRef = useRef([])
  const outputRef = useRef(null)
  const inputRef = useRef(null)
  const lastTabRef = useRef(null) // input at the last ambiguous Tab, for "press Tab twice to list"

  useEffect(() => {
    outputRef.current?.scrollTo({ top: outputRef.current.scrollHeight })
  }, [lines, open])

  // Changing to the simple view folds it; it can be unfolded again as always.
  useEffect(() => {
    if (simple) setOpen(false)
  }, [simple])

  // Once the terminal has been opened or the hint closed, it never comes back.
  function dismissHint() {
    setHintDone(true)
    try {
      localStorage.setItem(HINT_KEY, '1')
    } catch {
      /* storage unavailable: the hint shows again on the next visit */
    }
  }

  function toggle(e) {
    e.stopPropagation()
    dismissHint()
    setOpen((v) => !v)
  }

  // Opening it puts the cursor in the prompt, ready to type.
  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  function print(text, cls) {
    setLines((prev) => [...prev, { text, cls }])
  }

  function promptPath() {
    return '/' + currentPath.join('/')
  }

  function run(raw) {
    setLines((prev) => [...prev, { text: `guest@portfolio:${promptPath()}$ ${raw}` }])
    const trimmed = raw.trim()
    if (!trimmed) return

    const [cmd, rawArg] = trimmed.split(/\s+/)
    // tab completion appends '/' to folders, so accept "cd projects/"
    const arg = rawArg && rawArg !== '/' ? rawArg.replace(/\/+$/, '') : rawArg
    const path = resolvePath(currentPath, arg)
    const target = getNode(fsRoot, path)

    switch (cmd) {
      case 'ls': {
        if (!target) {
          print(`ls: ${arg}: No such file or directory`, 'text-rust')
          break
        }
        if (target.type !== 'dir') {
          print(arg)
          break
        }
        const names = sortedNames(target)
        if (!names.length) {
          print('(empty)', 'text-dim')
          break
        }
        print(names.map((n) => (target.children[n].type === 'dir' ? n + '/' : n)).join('   '))
        break
      }
      case 'cd': {
        const next = arg ? path : []
        if (arg && !target) {
          print(`cd: no such file or directory: ${arg}`, 'text-rust')
          break
        }
        if (arg && target.type !== 'dir') {
          print(`cd: not a directory: ${arg}`, 'text-rust')
          break
        }
        setCurrentPath(next)
        setExpandedPaths((prev) => expandAncestors(prev, next))
        break
      }
      case 'cat': {
        if (!arg) {
          print('usage: cat <file>', 'text-dim')
          break
        }
        if (!target) {
          print(`cat: ${arg}: No such file or directory`, 'text-rust')
        } else if (target.type === 'dir') {
          print(`cat: ${arg}: Is a directory`, 'text-rust')
        } else if (target.kind) {
          // a site or the game, not text: open it in the editor instead of a popup
          onOpenFile(path)
          print(`${t.term.openedEditor} ${arg}`, 'text-dim')
        } else {
          onCatFile(path)
          print(`${simple ? t.term.openedTab : t.term.opened} ${arg}`, 'text-dim')
        }
        break
      }
      case 'open': {
        if (!arg) {
          print('usage: open <file>', 'text-dim')
        } else if (!target) {
          print(`open: ${arg}: No such file or directory`, 'text-rust')
        } else if (target.type === 'dir') {
          print(`open: ${arg}: Is a directory`, 'text-rust')
        } else {
          onOpenFile(path)
        }
        break
      }
      case 'whoami':
        print(`${profile.name}\n${landing[lang].role}\n${landing[lang].availability}`)
        break
      case 'lang':
        if (LANGS.includes(arg)) {
          setLang(arg)
          setLines((prev) => [...prev, { key: 'langSet', cls: 'text-dim' }])
        } else {
          print(`usage: lang ${LANGS.join('|')}`, 'text-dim')
        }
        break
      case 'clear':
        setLines([])
        break
      case 'help':
        setLines((prev) => [...prev, { key: 'help' }])
        break
      default:
        print(`command not found: ${cmd}`, 'text-rust')
    }
  }

  function complete() {
    const tokens = input.split(/\s+/)
    const leading = input.match(/^\s*/)[0]
    let candidates
    let partial
    let before

    if (tokens.filter(Boolean).length <= 1 && !/\s$/.test(input)) {
      // completing the command name
      partial = input.trim()
      before = leading
      candidates = COMMANDS.filter((c) => c.startsWith(partial)).map((c) => ({ text: c, suffix: ' ' }))
    } else {
      const cmd = tokens.find(Boolean)
      const dirNode = getNode(fsRoot, currentPath)
      partial = /\s$/.test(input) ? '' : tokens[tokens.length - 1]
      before = input.slice(0, input.length - partial.length)
      if (!ARG_KINDS[cmd] || !dirNode.children) return
      candidates = sortedNames(dirNode)
        .filter((n) => n.startsWith(partial))
        .map((n) => ({ name: n, isDir: dirNode.children[n].type === 'dir' }))
        .filter(({ isDir }) => (ARG_KINDS[cmd] === 'dir' ? isDir : !isDir))
        .map(({ name, isDir }) => ({ text: name, suffix: isDir ? '/' : ' ' }))
    }

    if (!candidates.length) {
      lastTabRef.current = null
      return
    }
    if (candidates.length === 1) {
      setInput(before + candidates[0].text + candidates[0].suffix)
      lastTabRef.current = null
      return
    }

    // several matches: extend to the longest common prefix, list them on a second Tab
    const prefix = candidates.reduce((acc, { text }) => {
      let i = 0
      while (i < acc.length && i < text.length && acc[i] === text[i]) i++
      return acc.slice(0, i)
    }, candidates[0].text)

    if (prefix.length > partial.length) {
      setInput(before + prefix)
      lastTabRef.current = before + prefix
    } else if (lastTabRef.current === input) {
      setLines((prev) => [
        ...prev,
        { text: `guest@portfolio:${promptPath()}$ ${input}` },
        { text: candidates.map((c) => c.text + (c.suffix === '/' ? '/' : '')).join('   ') },
      ])
      lastTabRef.current = null
    } else {
      lastTabRef.current = input
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Tab') {
      e.preventDefault()
      complete()
      return
    }
    lastTabRef.current = null
    if (e.key === 'Enter') {
      run(input)
      if (input.trim()) historyRef.current.push(input)
      setHistoryIdx(historyRef.current.length)
      setInput('')
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setHistoryIdx((idx) => {
        const next = Math.max(0, idx - 1)
        setInput(historyRef.current[next] || '')
        return next
      })
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setHistoryIdx((idx) => {
        const next = Math.min(historyRef.current.length, idx + 1)
        setInput(historyRef.current[next] || '')
        return next
      })
    }
  }

  return (
    <div
      className={`${open ? 'h-[210px]' : ''} relative shrink-0 flex flex-col font-mono bg-terminal border-t border-border`}
      onClick={() => inputRef.current?.focus()}
    >
      {showHint && !open && !hintDone && (
        <TerminalHint text={t.terminalHint} closeLabel={t.closeHint} onOpen={toggle} onClose={dismissHint} />
      )}
      <button
        type="button"
        aria-expanded={open}
        aria-label={open ? t.hideTerminal : t.showTerminal}
        title={open ? t.hideTerminal : t.showTerminal}
        className={`flex shrink-0 items-center justify-between px-3 py-2 text-[11px] tracking-wide text-dim hover:text-ink md:py-1.5 ${
          open ? 'border-b border-border' : ''
        }`}
        onClick={toggle}
      >
        TERMINAL
        {open ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
      </button>
      {/* hidden rather than removed, so folding keeps what's been typed */}
      <div ref={outputRef} className={`${open ? '' : 'hidden'} flex-1 overflow-y-auto px-3 py-2 text-[12.5px] leading-relaxed`}>
        {lines.map((l, i) => (
          <div key={i} className={`whitespace-pre-wrap break-words ${l.cls || ''}`}>
            {l.key ? t.term[l.key] : l.text}
          </div>
        ))}
      </div>
      <div className={`${open ? 'flex' : 'hidden'} items-center gap-2 px-3 pb-2.5 shrink-0`}>
        <span className="text-sage text-[12.5px] whitespace-nowrap">
          guest@portfolio:{promptPath()}$
        </span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label={t.terminalInput}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck="false"
          className="min-w-0 flex-1 bg-transparent outline-none text-ink text-[16px] md:text-[12.5px]"
        />
      </div>
    </div>
  )
}
