import { useState } from 'react'
import { Download, ExternalLink, RotateCw } from 'lucide-react'
import { useLanguage } from '../i18n'

// What an embedded site may do. Notably missing: allow-top-navigation, so a site
// can never replace the portfolio with itself.
const SANDBOX =
  'allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-downloads allow-modals'

const TOOL = 'flex shrink-0 items-center gap-1.5 rounded px-2 py-1.5 text-[12px] text-dim hover:bg-white/10 hover:text-ink'

// A small browser inside a tab: shows a live site (or the CV) without leaving the portfolio.
// The bar shows the address the site started at. Browsers don't let a page see where the
// visitor goes inside another site, so it can't follow them, and there's no back button.
export default function BrowserPane({ title, url, note, download }) {
  const { t } = useLanguage()
  const [visit, setVisit] = useState(0) // changing it recreates the frame, back at the start
  const [loading, setLoading] = useState(true)
  // Most phones can't show a PDF inside a page: offer the file instead.
  const canShow = !download || navigator.pdfViewerEnabled !== false

  function restart() {
    setLoading(true)
    setVisit((v) => v + 1)
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex shrink-0 items-center gap-1 border-b border-border px-1.5 py-1">
        {canShow && (
          <button type="button" className={TOOL} aria-label={t.restart} title={t.restart} onClick={restart}>
            <RotateCw size={14} />
          </button>
        )}
        <span className="min-w-0 flex-1 truncate rounded bg-[#1b1c22] px-3 py-1.5 text-[12px] text-ink/85">
          {url.replace(/^https?:\/\//, '')}
        </span>
        {download && (
          <a className={TOOL} href={url} download>
            <Download size={14} /> <span className="hidden sm:inline">{t.download}</span>
          </a>
        )}
        <a className={TOOL} href={url} target="_blank" rel="noreferrer" aria-label={t.openOutside} title={t.openOutside}>
          <ExternalLink size={14} /> <span className="hidden sm:inline">{t.openOutside}</span>
        </a>
      </div>

      <div className="relative min-h-0 flex-1">
        {canShow ? (
          <iframe
            key={visit}
            title={title}
            src={url}
            sandbox={download ? undefined : SANDBOX} // browsers refuse to show PDFs in a sandbox
            allow="fullscreen; clipboard-write"
            className="h-full w-full border-0"
            onLoad={() => setLoading(false)}
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-5 px-6 text-center text-[14px]">
            <p>{t.noPdf}</p>
            <a
              className="inline-flex items-center gap-2 rounded bg-gold px-3.5 py-2 text-[13px] font-semibold text-black"
              href={url}
              download
            >
              <Download size={15} /> {t.downloadCv}
            </a>
          </div>
        )}
        {canShow && loading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-editor px-6 text-center text-[13px]" role="status">
            <p>
              {t.opening} {title}
              <span className="motion-safe:animate-pulse">_</span>
            </p>
            {note && <p className="text-dim">{note}</p>}
          </div>
        )}
      </div>
    </div>
  )
}
