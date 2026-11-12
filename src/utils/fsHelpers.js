export function getNode(root, pathArr) {
  let node = root
  for (const seg of pathArr) {
    if (!node.children || !node.children[seg]) return null
    node = node.children[seg]
  }
  return node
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
