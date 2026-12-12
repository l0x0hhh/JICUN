// 校园实拍与 Android 运行截图组成官网。所有站内资源都跟随 Vite 的部署基路径。
import { ArrowDown, ArrowDownRight, ArrowUp, ArrowUpRight, Download, MapPin, Menu, Plus, X, ZoomIn } from 'lucide-react'
import * as motion from 'motion/react-m'
import { domMin, LazyMotion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { dict, type Copy, type Lang } from './i18n'
import { initialIOSRelease, parseIOSRelease, type IOSRelease } from './ios-release.mjs'

const base = import.meta.env.BASE_URL
const repo = 'https://github.com/l0x0hhh/zongce'
const readme = repo + '/blob/main/README.md'
const languageKey = 'jicun-lang'
const screens = ['home', 'autofill', 'achievements', 'export']
const screenshot = (name: string) => base + 'screen-' + name + '.png'
type Preview = { name: string; alt: string }
type ShowPreview = (preview: Preview) => void

function initialLang(): Lang {
  const query = new URLSearchParams(location.search).get('lang')
  if (query === 'zh' || query === 'en') return query
  try {
    const saved = localStorage.getItem(languageKey)
    if (saved === 'zh' || saved === 'en') return saved
  } catch { /* 隐私模式可能禁用存储，继续使用浏览器语言。 */ }
  return navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en'
}

// 版本号仅用于展示，下载始终使用本站 APK。邀请失效时保留说明，撤下链接。
function useReleases() {
  const [ios, setIOS] = useState<IOSRelease>(initialIOSRelease)
  const [version, setVersion] = useState('')
  useEffect(() => {
    const controller = new AbortController()
    async function load(name: string) {
      const response = await fetch(base + 'downloads/' + name + '.json', {
        signal: controller.signal, cache: 'no-cache',
      })
      if (!response.ok) throw new Error('Release metadata unavailable')
      return response.json()
    }
    load('ios').then(data => setIOS(parseIOSRelease(data))).catch(() => {
      if (!controller.signal.aborted) setIOS({ ...initialIOSRelease, state: 'unavailable' })
    })
    load('latest').then(data => {
      if (typeof data.version === 'string' && /^\d+\.\d+\.\d+$/.test(data.version)) setVersion(data.version)
    }).catch(() => { /* 版本信息不可用时仍支持离线页面中的下载链接。 */ })
    return () => controller.abort()
  }, [])
  useEffect(() => {
    if (ios.state !== 'available' || !ios.expiresAt) return
    const expiry = Date.parse(ios.expiresAt)
    const check = () => {
      if (Date.now() >= expiry) setIOS(current => ({ ...current, state: 'expired', url: null }))
    }
    const timer = window.setInterval(check, 60_000)
    document.addEventListener('visibilitychange', check)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', check)
    }
  }, [ios])
  return { ios, version }
}

function Header({ t, lang, onLang }: { t: Copy; lang: Lang; onLang: (lang: Lang) => void }) {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const threshold = 0.64
    const observer = new IntersectionObserver(([entry]) => setSolid(entry.intersectionRatio < threshold), { threshold })
    observer.observe(document.getElementById('top')!)
    return () => observer.disconnect()
  }, [])
  return <header className={`header${solid || open ? ' solid' : ''}`} onKeyDown={event => {
    if (event.key === 'Escape' && open) { setOpen(false); menu.current?.focus() }
  }} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
  }}>
    <div className="shell bar">
      <a href="#top" className="brand" onClick={() => setOpen(false)} aria-label={t.home}>
        <img src={base + 'apple-touch-icon.png'} width="38" height="38" alt="" />暨存
      </a>
      <div className="nav-tools">
        <div className="language" role="group" aria-label={t.language}>
          {(['zh', 'en'] as const).map(value =>
            <button key={value} lang={value} aria-pressed={lang === value} onClick={() => {
              onLang(value)
              setOpen(false)
            }}>{value === 'zh' ? '中' : 'EN'}</button>)}
        </div>
        <button ref={menu} className="menu" aria-controls="navigation" aria-expanded={open}
          aria-label={open ? t.close : t.menu} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      <nav className={open ? 'open' : ''} id="navigation" onClick={() => setOpen(false)}>
        <a href="#screenshots">{t.preview}</a>
        <a href="#privacy">{t.privacy}</a>
        <a href="#download">{t.download}</a>
        <a href={repo} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} /></a>
      </nav>
    </div>
  </header>
}

function AndroidLink({ t }: { t: Copy }) {
  return <a className="button" href={base + 'downloads/jicun.apk'} download="jicun.apk">
    <Download size={19} />{t.android}
  </a>
}

function Invitation({ t, url }: { t: Copy; url: string }) {
  return <a className="button glass" href={url} target="_blank" rel="noopener noreferrer">
    {t.ios.action}<ArrowUpRight size={18} />
  </a>
}

// 校门前景沿实拍拱顶裁切，和底图使用相同位移，让标题从建筑后方掠过。
function Hero({ t, ios, reduced }: { t: Copy; ios: IOSRelease; reduced: boolean }) {
  const section = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] })
  const archY = useTransform(scrollYProgress, [0, 0.57], ['0svh', '-23svh'])
  const scale = useTransform(scrollYProgress, [0, 0.57], [1, 1.15])
  const titleY = useTransform(scrollYProgress, [0.08, 0.57], ['0svh', '33svh'])
  // 使用同一个进度值计算淡出，避免部分浏览器把透明度绑定到粘性容器的独立时间轴。
  const titleOpacity = useTransform(() => Math.min(1, Math.max(0, (0.52 - scrollYProgress.get()) / 0.17)))
  const bodyOpacity = useTransform(() => Math.max(0, 1 - scrollYProgress.get() / 0.105))
  const visibility = useTransform(() => bodyOpacity.get() > 0 ? 'visible' : 'hidden')

  return <section id="top" className="hero" ref={section}>
    <div className="hero-frame">
      {[false, true].map(front => <motion.img key={String(front)} alt={front ? '' : t.gate}
        className={front ? 'gate foreground' : 'gate'} style={reduced ? undefined : { y: archY, scale }}
        src={base + 'gate.webp'} srcSet={base + 'gate-small.webp 1550w, ' + base + 'gate.webp 2800w'}
        sizes="(max-width: 740px) 122svh, max(100vw, 139svh)" fetchPriority="high" />)}
      <div className="hero-copy">
        <motion.h1 style={reduced ? undefined : { y: titleY, opacity: titleOpacity }}>
          {t.title.map(line => <span key={line}>{line}</span>)}
        </motion.h1>
        <motion.div className="hero-actions" style={reduced ? undefined : { opacity: bodyOpacity, visibility }}>
          <p>{t.intro}</p>
          <div className="actions">
            <AndroidLink t={t} />
            {ios.url ? <Invitation t={t} url={ios.url} /> :
              <a className="button glass" href="#ios-download">{t.ios.pendingAction}<ArrowDownRight size={18} /></a>}
          </div>
        </motion.div>
      </div>
      <a className="explore" href="#screenshots" aria-label={t.explore}>{t.explore}<span><ArrowDown size={19} /></span></a>
    </div>
  </section>
}

// 桌面端随原生滚动切换步骤。窄屏、矮屏和减弱动态效果模式只使用点选。
function Walkthrough({ t, show }: { t: Copy; show: ShowPreview }) {
  const section = useRef<HTMLElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(0)
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const last = screens.length - 1
  const distance = () => section.current && frame.current ? section.current.offsetHeight - frame.current.offsetHeight : 0
  const activeStep = useTransform(scrollYProgress, value => Math.round(value * last))
  useMotionValueEvent(activeStep, 'change', value => {
    if (distance() > 1) setStep(value)
  })
  function select(index: number) {
    const range = distance()
    if (range > 1 && section.current) {
      const top = window.scrollY + section.current.getBoundingClientRect().top
      window.scrollTo({ top: top + range * index / last, behavior: 'instant' })
    }
    setStep(index)
  }
  const current = t.steps[step]
  return <section className="walkthrough" id="screenshots" ref={section} aria-labelledby="guide">
    <div className="walk-frame" ref={frame}>
      <div className="content walk-grid">
        <div className="guide">
          <h2 id="guide">{t.guide}</h2>
          <div className="steps">
            {t.steps.map((item, index) =>
              <button key={index} aria-pressed={step === index} onClick={() => select(index)} aria-controls="screen">
                <span className="number">0{index + 1}</span>
                <span className="step-copy">
                  <b className="long">{item.title}</b><b className="short">{item.name}</b>
                  <span className="explanation" aria-hidden={index !== step}><span>{item.text}</span></span>
                </span>
              </button>)}
          </div>
          <p className="mobile-description" aria-live="polite">{current.text}</p>
        </div>
        <figure className="device" id="screen">
          <button className="screen" aria-label={t.zoom + ' · ' + current.alt}
            onClick={() => show({ name: screens[step], alt: current.alt })}>
            {screens.map((name, index) => <img src={screenshot(name)} key={name} alt={t.steps[index].alt}
              loading="lazy" width="720" height="1480" aria-hidden={step !== index} />)}
            <span className="zoom"><ZoomIn size={19} /></span>
          </button>
          <figcaption>{t.capture}</figcaption>
        </figure>
      </div>
    </div>
  </section>
}

// 体育馆照片保留原始比例，滚动时仅移动相框和文字，不裁掉建筑。
function Campus({ t, reduced, show }: { t: Copy; reduced: boolean; show: ShowPreview }) {
  const section = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['7svh', '-7svh'])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1, 0.97])
  const textY = useTransform(scrollYProgress, [0, 1], ['-3svh', '3svh'])
  const c = t.campus
  return <section className="campus" id="features" ref={section}>
    <div className="shell campus-grid">
      <motion.figure style={reduced ? undefined : { y, scale }}>
        <img src={base + 'gym.webp'} loading="lazy" width="1146" height="735" alt={c.alt} />
        <figcaption><MapPin size={15} />{c.location}</figcaption>
      </motion.figure>
      <motion.div style={reduced ? undefined : { y: textY }}>
        <h2>{c.title[0]}<br />{c.title[1]}</h2>
        <p>{c.text}</p>
        <button className="text-link" onClick={() => show({ name: 'records', alt: c.records })}>
          {c.button}<ZoomIn size={18} />
        </button>
      </motion.div>
    </div>
  </section>
}

function Privacy({ t, show }: { t: Copy; show: ShowPreview }) {
  const s = t.safety
  return <section id="privacy" className="content privacy">
    <div>
      <h2>{s.title[0]}<br />{s.title[1]}</h2>
      <p>{s.local}</p>
      <a className="text-link" href={readme + '#数据与隐私'} target="_blank" rel="noreferrer">
        {s.more}<ArrowUpRight size={17} />
      </a>
    </div>
    <div>
      {s.topics.map(({ title, text }, index) => <details key={index}>
        <summary>{title}<Plus size={22} aria-hidden="true" /></summary>
        <p>{text}</p>
        {index === 1 && <button className="text-link" onClick={() => show({ name: 'backup', alt: s.backup })}>
          {s.button}<ZoomIn size={17} />
        </button>}
      </details>)}
    </div>
  </section>
}

function DownloadSection({ t, ios, version }: { t: Copy; ios: IOSRelease; version: string }) {
  return <section className="download" id="download">
    <div className="content">
      <h2>{t.install}</h2>
      <div className="platforms">
        <article>
          <h3>Android {version && <span>v{version}</span>}</h3>
          <small>{t.androidNote}</small>
          <p>{t.androidText}</p>
          <AndroidLink t={t} />
        </article>
        <article id="ios-download">
          <h3>iPhone {ios.version && <span>v{ios.version} ({ios.build})</span>}</h3>
          <small>iOS {ios.minimumIOS}+ · {t.ios.status[ios.state]}</small>
          <p>{t.ios.description[ios.state]}</p>
          {ios.url && <Invitation t={t} url={ios.url} />}
          <a className="text-link" href={base + 'ios-privacy.html'} target="_blank" rel="noreferrer">
            {t.ios.privacy}<ArrowUpRight size={16} />
          </a>
        </article>
      </div>
    </div>
  </section>
}

function Lightbox({ t, preview, close }: { t: Copy; preview: Preview; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    dialog.current?.showModal()
  }, [])
  return <dialog ref={dialog} aria-label={preview.alt} onClose={close}
    onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
    <button aria-label={t.close} onClick={() => dialog.current?.close()}><X /></button>
    <img src={screenshot(preview.name)} width="720" height="1480" alt={preview.alt} />
  </dialog>
}

export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang)
  const [preview, setPreview] = useState<Preview | null>(null)
  const { ios, version } = useReleases()
  const reduced = !!useReducedMotion()
  const t = dict[lang]

  useEffect(() => {
    document.documentElement.lang = t.meta.htmlLang
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.intro)
    try { localStorage.setItem(languageKey, lang) } catch { /* 存储受限时仍可切换语言。 */ }
  }, [lang, t])

  // 直接打开锚点链接时，等 React 挂载完对应段落再定位。
  useEffect(() => {
    if (location.hash && window.scrollY === 0) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    }
  }, [])

  function changeLang(value: Lang) {
    const url = new URL(location.href)
    url.searchParams.set('lang', value)
    history.replaceState(history.state, '', url)
    setLang(value)
  }

  return <>
    <a href="#main" className="skip">{t.skip}</a>
    <Header t={t} lang={lang} onLang={changeLang} />
    <main id="main">
      <LazyMotion features={domMin} strict>
        <Hero t={t} ios={ios} reduced={reduced} />
        <Walkthrough t={t} show={setPreview} />
        <Campus t={t} reduced={reduced} show={setPreview} />
      </LazyMotion>
      <Privacy t={t} show={setPreview} />
      <DownloadSection t={t} ios={ios} version={version} />
    </main>
    <footer>
      <div className="content">
        <a href="#top" className="brand" aria-label={t.home}>暨存 <ArrowUp size={19} /></a>
        <div className="footer-links">
          <a href={repo} target="_blank" rel="noreferrer">GitHub</a>
          <a href={readme} target="_blank" rel="noreferrer">README</a>
          <a href={repo + '/blob/main/LICENSE'} target="_blank" rel="noreferrer">{t.license}</a>
          <a href="#privacy">{t.privacy}</a>
        </div>
        <small>{t.independent}</small>
      </div>
    </footer>
    {preview && <Lightbox t={t} preview={preview} close={() => setPreview(null)} />}
  </>
}
