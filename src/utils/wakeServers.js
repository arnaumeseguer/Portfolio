import { projects } from '../data/profile'

let done = false

// Some projects run on free servers that fall asleep when nobody uses them. This knocks on
// their door, so they're awake (or nearly) when the visitor opens the demo.
// Once per visit, to spend as few free hours as possible. Nothing waits for the answer:
// if it fails, the portfolio doesn't notice.
export function wakeServers() {
  if (done) return
  done = true
  for (const { wakeUrl } of projects) {
    // no-cors: the answer can't be read, and it isn't needed
    if (wakeUrl) fetch(wakeUrl, { mode: 'no-cors', credentials: 'omit', cache: 'no-store' }).catch(() => {})
  }
}
