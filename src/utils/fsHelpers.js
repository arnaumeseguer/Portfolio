export function getNode(root, pathArr) {
  let node = root
  for (const seg of pathArr) {
    if (!node.children || !Object.hasOwn(node.children, seg)) return null
    node = node.children[seg]
  }
  return node
}

// Turns what's typed in the terminal ("..", "~/projects", "projects/erstorage.md")
// into a path array. It may not exist: check it with getNode.
export function resolvePath(currentPath, arg) {
  if (!arg) return currentPath
  const fromRoot = /^[~/]/.test(arg)
  const path = fromRoot ? [] : [...currentPath]
  for (const seg of arg.replace(/^~/, '').split('/')) {
    if (seg === '..') path.pop()
    else if (seg && seg !== '.') path.push(seg)
  }
  return path
}

export function sortedNames(dirNode) {
  return Object.keys(dirNode.children).sort((a, b) => {
    const da = dirNode.children[a].type === 'dir'
    const db = dirNode.children[b].type === 'dir'
    if (da !== db) return da ? -1 : 1
    return a.localeCompare(b)
  })
}

// Returns a new Set with every ancestor folder of pathArr marked expanded,
// without mutating the Set that was passed in.
export function expandAncestors(expandedPaths, pathArr) {
  const next = new Set(expandedPaths)
  const acc = []
  for (const seg of pathArr) {
    acc.push(seg)
    next.add(acc.join('/'))
  }
  return next
}
