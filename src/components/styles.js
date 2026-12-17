// Classes shared by several components.

// Width shared by every block, so their left edges line up. It grows with the pane: 860px at
// least (or all there is, on small screens), then 88% of it, up to 1560px.
export const PAGE = 'mx-auto w-full max-w-[max(860px,min(88%,1560px))] px-5 sm:px-10'

const BUTTON = 'inline-flex items-center gap-2 rounded border px-3.5 py-2 text-[13px] transition-colors'
export const PRIMARY = `${BUTTON} border-gold bg-gold font-semibold text-black hover:bg-[#ff9f1a] hover:border-[#ff9f1a]`
export const SECONDARY = `${BUTTON} border-border bg-black/60 text-ink hover:border-gold hover:text-gold`
export const LINK = 'text-ink underline decoration-faint underline-offset-4 hover:text-gold hover:decoration-gold'
export const TAG = 'rounded border border-border bg-black/60 px-2 py-0.5 text-[12px] [font-family:inherit] text-skyblue'
