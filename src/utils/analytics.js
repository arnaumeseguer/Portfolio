// Counts a visit in Vercel Web Analytics, and each tab opened as if it were a page: that's how
// its dashboard shows what people look at. The script is loaded in index.html.
export function countPage(path) {
  window.va?.('pageview', { path, route: path })
}
