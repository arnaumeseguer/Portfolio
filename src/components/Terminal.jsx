import { useEffect, useRef, useState } from 'react'
import { getNode, sortedNames, expandAncestors } from '../utils/fsHelpers'

export default function Terminal({ fsRoot, currentPath, setCurrentPath, setExpandedPaths, onCatFile }) {
  const [lines, setLines] = useState([
    { text: "Welcome. Type 'help' to see available commands.", cls: 'text-dim' },
  ])
  const [input, setInput] = useState('')
  const [historyIdx, setHistoryIdx] = useState(0)
  const historyRef = useRef([])
  const outputRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    outputRef.current?.scrollTo({ top: outputRef.current.scrollHeight })
  }, [lines])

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

    const [cmd, arg] = trimmed.split(/\s+/)
    const dirNode = getNode(fsRoot, currentPath)

    switch (cmd) {
      case 'ls': {
        const names = sortedNames(dirNode)
        if (!names.length) {
          print('(empty)', 'text-dim')
          break
        }
        print(names.map((n) => (dirNode.children[n].type === 'dir' ? n + '/' : n)).join('   '))
        break
      }
      case 'cd': {
        let next = currentPath
        if (!arg || arg === '/' || arg === '~') {
          next = []
        } else if (arg === '..') {
          next = currentPath.slice(0, -1)
        } else {
          const target = dirNode.children && dirNode.children[arg]
          if (!target) {
            print(`cd: no such file or directory: ${arg}`, 'text-rust')
            break
          }
          if (target.type !== 'dir') {
            print(`cd: not a directory: ${arg}`, 'text-rust')
            break
          }
          next = [...currentPath, arg]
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
        const target = dirNode.children && dirNode.children[arg]
        if (!target) {
          print(`cat: ${arg}: No such file or directory`, 'text-rust')
        } else if (target.type === 'dir') {
          print(`cat: ${arg}: Is a directory`, 'text-rust')
        } else {
          onCatFile(arg, target.content)
          print(`Opened ${arg} in a new window.`, 'text-dim')
        }
        break
      }
      case 'clear':
        setLines([])
        break
      case 'help':
        print('Commands: ls, cd <dir>, cd .., cd, cat <file>, clear, help')
        break
      default:
        print(`command not found: ${cmd}`, 'text-rust')
    }
  }

  function handleKeyDown(e) {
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
      className="h-[210px] shrink-0 flex flex-col bg-terminal border-t border-border"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="px-3 py-1.5 text-[11px] tracking-wide text-dim border-b border-border shrink-0">
        TERMINAL
      </div>
      <div ref={outputRef} className="flex-1 overflow-y-auto px-3 py-2 text-[12.5px] leading-relaxed">
        {lines.map((l, i) => (
          <div key={i} className={`whitespace-pre-wrap break-words ${l.cls || ''}`}>
            {l.text}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 px-3 pb-2.5 shrink-0">
        <span className="text-sage text-[12.5px] whitespace-nowrap">
          guest@portfolio:{promptPath()}$
        </span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          autoComplete="off"
          spellCheck="false"
          className="flex-1 bg-transparent outline-none text-ink text-[12.5px]"
        />
      </div>
    </div>
  )
}
