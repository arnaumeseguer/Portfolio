import { useEffect, useRef } from 'react'
import { Home, Menu, Moon, Sun, X } from 'lucide-react'
import Hint, { useHint } from './Hint'
import { getIcon } from '../utils/fileIcons'
import { LANGS, useLanguage } from '../i18n'
import { getNode } from '../utils/fsHelpers'
import { useTheme } from '../theme'
import { useView } from '../view'
import ViewToggle from './ViewToggle'

function Tab({ active, onSelect, icon, label, children }) {
  const ref = useRef(null)
  // Opening a file can put its tab outside the visible part of the bar.
  useEffect(() => {
    if (active) ref.current?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [active])

  return (
    <div
      ref={ref}
      className={`flex shrink-0 items-center whitespace-nowrap border-r border-border text-[12.5px] ${
        active ? 'bg-tab-active text-ink shadow-[inset_0_2px_0_rgb(var(--gold))]' : 'text-dim hover:text-ink'
      }`}
    >
      <button
        type="button"
        aria-current={active ? 'page' : undefined}
        className="flex items-center gap-2 px-3 py-2 focus-visible:bg-ink/10 focus-visible:outline-none"
        onClick={onSelect}
      >
        {icon}
        <span>{label}</span>
      </button>
      {children}
    </div>
  )
}

function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage()
  return (
    <div role="group" aria-label={t.language} className="flex shrink-0 items-center border-l border-border px-1.5">
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={lang === code}
          className={`rounded px-2 py-1.5 text-[12px] uppercase focus-visible:bg-ink/10 focus-visible:outline-none ${
            lang === code ? 'font-semibold text-gold' : 'text-dim hover:text-ink'
          }`}
          onClick={() => setLang(code)}
        >
          {code}
        </button>
      ))}
    </div>
  )
}

function ThemeToggle() {
  const { t } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const Icon = theme === 'light' ? Moon : Sun
  const label = theme === 'light' ? t.darkTheme : t.lightTheme
  return (
    <button
      type="button"
      className="flex shrink-0 items-center border-l border-border px-2.5 text-dim hover:text-gold focus-visible:bg-ink/10 focus-visible:outline-none"
      aria-label={label}
      title={label}
      onClick={toggleTheme}
    >
      <Icon size={15} />
    </button>
  )
}

// The only bar of the app: the menu button on small screens, the Home tab
// (always there, it's the landing page), the open files, the view, the theme and the language.
export default function TabBar({ fsRoot, tabs, activeTab, onSelect, onClose, onOpenMenu }) {
  const { t } = useLanguage()
  const { simple, setSimple } = useView()
  const [hintPending, dismissHint] = useHint('portfolio-code-hint')
  return (
    <div className="relative flex min-h-[37px] shrink-0 border-b border-border bg-tab">
      <button
        type="button"
        className="flex items-center border-r border-border px-3 text-dim hover:text-ink md:hidden"
        aria-label={t.showExplorer}
        onClick={onOpenMenu}
      >
        <Menu size={16} />
      </button>

      {/* outside the scrolling part, so Home is always one tap away */}
      <Tab
        active={activeTab === null}
        onSelect={() => onSelect(null)}
        icon={<Home size={14} className="shrink-0 text-gold" />}
        label={t.home}
      />

      <nav className="flex min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {tabs.map((tab) => {
          const { Icon, className } = getIcon(tab.label, { simple })
          const label = (simple && getNode(fsRoot, tab.path)?.label) || tab.label
          return (
            <Tab
              key={tab.id}
              active={activeTab === tab.id}
              onSelect={() => onSelect(tab.id)}
              icon={<Icon size={14} className={`shrink-0 ${className}`} />}
              label={label}
            >
              <button
                type="button"
                className="mr-1.5 rounded p-1 text-dim hover:bg-ink/10 hover:text-rust"
                aria-label={`${t.closeTab} ${label}`}
                onClick={() => onClose(tab.id)}
              >
                <X size={13} />
              </button>
            </Tab>
          )
        })}
      </nav>

      {/* On big screens this wrapper lets the bubble sit right under the button. On small ones the
          button is inside the menu, so the bubble points at the menu instead. */}
      <div className="flex md:relative">
        <ViewToggle className="hidden border-l border-border px-3 md:flex" />
        {simple && activeTab === null && hintPending && (
          <Hint
            text={t.codeHint}
            closeLabel={t.closeHint}
            onOpen={() => setSimple(false)}
            onClose={dismissHint}
            className="left-2 top-full mt-2.5 w-max md:left-auto md:right-0"
            arrow="-top-1 left-[11px] md:left-auto md:right-[60px]"
          />
        )}
      </div>
      <ThemeToggle />
      <LanguageSwitcher />
    </div>
  )
}
