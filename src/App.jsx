import React, { useState, useEffect } from 'react'
import {
  Award, BadgeCheck, HeartPulse, GraduationCap, Building2, Activity, MapPin, Clock, Check, Copy, X,
  MessageCircle, Instagram, CalendarPlus, CalendarCheck, ArrowRight, ZoomIn, Menu, Info, ShieldCheck,
} from 'lucide-react'
import { BRAND, BOOKING_URL, OPTIONS, SERVICES } from './data.js'

const LINE_URL = `https://line.me/ti/p/~${BRAND.line}`
const IG_URL = `https://www.instagram.com/${BRAND.ig}/`
const fmt = n => n.toLocaleString('zh-TW')
const pad = n => String(n).padStart(2, '0')
const keyOf = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
const WD = ['日', '一', '二', '三', '四', '五', '六']
const fade = 'transition-colors duration-300'
const body = 'leading-relaxed tracking-wide text-mute'
const h2 = 'font-serif text-3xl font-semibold leading-tight text-ink sm:text-[42px]'
const btn = `inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium tracking-wide ${fade}`

const NAV = [['about', '關於我'], ['gallery', '相簿'], ['services', '服務方案'], ['booking', '預約時段'], ['faq', '常見問題']]

function Mark({ className = 'h-8 w-8', dark = false }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path d="M22 86 L50 14" stroke={dark ? '#FAF9F6' : '#3F6212'} strokeWidth="13" strokeLinecap="round" />
      <path d="M50 14 L78 86" stroke={dark ? '#E7E5E4' : '#1C1917'} strokeWidth="13" strokeLinecap="round" />
      <path d="M25 62 C38 50, 54 74, 75 56" fill="none" stroke={dark ? '#E9B872' : '#B45309'} strokeWidth="7.5" strokeLinecap="round" />
    </svg>
  )
}

function Wave({ className = 'h-3 w-10' }) {
  return <svg viewBox="0 0 54 20" className={className} aria-hidden="true"><path d="M3 12 C16 0, 32 24, 51 6" fill="none" stroke="#B45309" strokeWidth="4" strokeLinecap="round" /></svg>
}

function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <div className="fixed inset-x-0 top-3 z-40 px-4">
      <nav className="mx-auto flex h-14 max-w-5xl items-center gap-4 rounded-full border border-stone-200 bg-paper/90 pl-5 pr-2 backdrop-blur">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Amadeus Fitness & Sport Massage 回到頂端">
          <Mark className="h-8 w-8 shrink-0" />
          <span className="leading-none">
            <span className="block font-serif text-[17px] font-bold tracking-[0.18em] text-ink">AMADEUS</span>
            <span className="mt-1 hidden text-[9px] font-medium tracking-[0.2em] text-olive sm:block">FITNESS &amp; SPORT MASSAGE</span>
          </span>
        </a>
        <div className="ml-auto hidden items-center md:flex">
          {NAV.map(([id, t]) => <a key={id} href={'#' + id} className={`rounded-full px-4 py-2 text-sm tracking-wide text-mute hover:text-ink ${fade}`}>{t}</a>)}
        </div>
        <a href="#booking" className={`ml-auto hidden h-10 items-center rounded-full bg-olive px-5 text-sm font-medium tracking-wide text-white hover:bg-olive-dark sm:inline-flex md:ml-2`}>立即預約</a>
        <button className="ml-auto grid h-10 w-10 place-items-center rounded-full text-ink sm:ml-0 md:hidden" aria-label="選單" onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
      </nav>
      {open && (
        <div className="mx-auto mt-2 max-w-5xl rounded-2xl border border-stone-200 bg-paper p-2 md:hidden">
          {NAV.map(([id, t]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-sm tracking-wide text-ink hover:bg-oat">{t}</a>)}
        </div>
      )}
    </div>
  )
}

function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-12 lg:pt-36">
      <div className="lg:col-span-5">
        <p className="flex items-center gap-3 text-sm tracking-[0.2em] text-olive"><Wave />雙北・一對一</p>
        <h1 className="mt-5 font-serif text-[40px] font-semibold leading-[1.15] text-ink sm:text-[52px]">練得對，<br />也鬆得開</h1>
        <p className={`mt-6 max-w-2xl text-[17px] ${body}`}>
          一對一體適能指導＋運動按摩放鬆，由 ACSM 認證私人教練親自帶課。訓練幫你變強，按摩讓你放鬆，一次照顧到。
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a href="#booking" className={`${btn} bg-olive text-white hover:bg-olive-dark`}>立即預約諮詢<ArrowRight size={18} /></a>
          <a href="#services" className={`text-[15px] tracking-wide text-ink underline decoration-stone-300 underline-offset-8 hover:decoration-ink ${fade}`}>看服務與價格</a>
        </div>
        <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-stone-200 pt-6">
          {[['週末＋平日晚上', '皆可預約'], ['NT$800', '首次體驗課'], ['3 張', '專業證照']].map(([a, b]) => (
            <div key={b}><dt className="font-serif text-xl font-semibold tabular-nums text-ink sm:text-2xl">{a}</dt><dd className="mt-1 text-xs tracking-wide text-mute sm:text-sm">{b}</dd></div>
          ))}
        </dl>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-7">
        {[
          ['./photos/hero-rope.jpg', 'Amadeus 帶體適能訓練', '體適能指導', 'center'],
          ['./photos/massage-1.jpg', 'Amadeus 進行運動按摩放鬆', '運動按摩放鬆', 'center 20%'],
        ].map(([src, alt, label, pos], i) => (
          <figure key={src} className={`relative aspect-[3/5] overflow-hidden rounded-2xl border border-stone-200 bg-oat ${i === 1 ? 'lg:mt-10' : 'lg:mb-10'}`}>
            <img src={src} alt={alt} style={{ objectPosition: pos }} className="h-full w-full object-cover" />
            <figcaption className="absolute bottom-3 left-3 rounded-full bg-paper/90 px-3 py-1.5 text-xs font-medium tracking-wide text-ink backdrop-blur sm:text-sm">{label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

const BADGES = [
  { icon: Award, t: 'ACSM-CPT', d: '美國運動醫學會\n認證私人教練' },
  { icon: BadgeCheck, t: '體適能指導員 C 級', d: '中華民國\n國家體適能指導員' },
  { icon: HeartPulse, t: 'CPR＋AED', d: '心肺復甦術與\n自動體外電擊器' },
  { icon: GraduationCap, t: '陽明交大', d: '物理治療暨輔助科技學系\n五年級在學' },
]
const DOCS = [
  { src: './cert-acsm.jpg', t: 'ACSM Certified Personal Trainer 證書', w: 1400, h: 1082 },
  { src: './enrollment.jpg', t: '國立陽明交通大學 在學證明（學號與生日已遮蔽）', w: 1200, h: 1330 },
]

function About() {
  const [view, setView] = useState(null)
  useEffect(() => {
    if (!view) return
    const k = e => e.key === 'Escape' && setView(null)
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  }, [view])
  return (
    <section id="about" className="bg-oat">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="flex items-center gap-3 text-sm tracking-[0.2em] text-olive"><Wave />關於我</p>
            <h2 className={`mt-4 ${h2}`}>把運動科學，<br />放進你的日常</h2>
            <p className={`mt-6 max-w-2xl ${body}`}>我是 Amadeus。念了五年人體動作與運動相關的課程，我發現很多人不是不想動，而是不知道從哪裡開始、怎樣才適合自己。</p>
            <p className={`mt-4 max-w-2xl ${body}`}>所以我的課不追求操到極限，而是先看懂你的身體習慣，再一步步加上力量與活動度。訓練之後，也可以用運動按摩讓緊繃的地方好好放鬆。</p>
          </div>
          <figure className="max-w-sm lg:col-span-5 lg:col-start-8 lg:max-w-none">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-stone-200 bg-paper">
              <img src="./photos/portrait.jpg" alt="Amadeus 的個人照" width={935} height={1400} loading="lazy" className="h-full w-full object-cover object-top" />
            </div>
          </figure>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-stone-200 bg-stone-200 lg:grid-cols-4">
          {BADGES.map(({ icon: I, t, d }) => (
            <div key={t} className="bg-paper p-6">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-olive-soft text-olive"><I size={20} strokeWidth={1.75} /></span>
              <div className="mt-4 font-serif text-lg font-semibold text-ink">{t}</div>
              <div className="mt-1 whitespace-pre-line text-sm leading-relaxed tracking-wide text-mute">{d}</div>
            </div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {DOCS.map(doc => (
            <button key={doc.src} onClick={() => setView(doc)} className={`group overflow-hidden rounded-2xl border border-stone-200 bg-white/80 text-left hover:border-stone-400 ${fade}`}>
              <div className="relative h-52 overflow-hidden bg-oat"><img src={doc.src} alt={doc.t} width={doc.w} height={doc.h} loading="lazy" className="h-full w-full object-cover object-top" /></div>
              <div className="flex items-center justify-between gap-3 p-4 text-sm tracking-wide text-ink">{doc.t}<ZoomIn size={16} className="shrink-0 text-mute" /></div>
            </button>
          ))}
        </div>
      </div>
      {view && (
        <div role="dialog" aria-modal="true" aria-label={view.t} onClick={() => setView(null)} className="fixed inset-0 z-50 grid place-items-center bg-ink/70 p-4">
          <div className="relative max-h-full w-full max-w-3xl overflow-auto rounded-2xl bg-paper p-3" onClick={e => e.stopPropagation()}>
            <button onClick={() => setView(null)} aria-label="關閉" className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-paper text-ink shadow-sm"><X size={18} /></button>
            <img src={view.src} alt={view.t} className="w-full rounded-lg" />
            <p className="px-2 pt-3 text-sm tracking-wide text-mute">{view.t}</p>
          </div>
        </div>
      )}
    </section>
  )
}

const GALLERY = [
  { src: './photos/massage-2.jpg', pos: '48% center' },
  { src: './photos/massage-3.jpg', pos: 'center 40%' },
  { src: './photos/treadmill.jpg', pos: 'center' },
  { src: './photos/lunge-gym.jpg', pos: 'center top' },
  { src: './photos/sled.jpg', pos: 'center 20%' },
  { src: './photos/overhead.jpg', pos: 'center' },
  { src: './photos/lunge-outdoor.jpg', pos: 'center' },
  { src: './photos/burpee.jpg', pos: 'center 60%' },
]

function Gallery() {
  const [view, setView] = useState(null)
  useEffect(() => {
    if (view === null) return
    const k = e => e.key === 'Escape' && setView(null)
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  }, [view])
  return (
    <section id="gallery" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <p className="flex items-center gap-3 text-sm tracking-[0.2em] text-olive"><Wave />相簿</p>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {GALLERY.map((g, i) => (
          <button key={g.src} onClick={() => setView(i)} aria-label={`放大第 ${i + 1} 張照片`} className={`group overflow-hidden rounded-2xl border border-stone-200 bg-oat aspect-[4/5]`}>
            <img src={g.src} alt="" loading="lazy" style={{ objectPosition: g.pos }} className={`h-full w-full object-cover opacity-95 group-hover:opacity-100 ${fade}`} />
          </button>
        ))}
      </div>
      {view !== null && (
        <div role="dialog" aria-modal="true" onClick={() => setView(null)} className="fixed inset-0 z-50 grid place-items-center bg-ink/80 p-4">
          <button onClick={() => setView(null)} aria-label="關閉" className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-paper text-ink"><X size={18} /></button>
          <img src={GALLERY[view].src} alt="" onClick={e => e.stopPropagation()} className="max-h-[88vh] w-auto max-w-full rounded-xl" />
        </div>
      )}
    </section>
  )
}

function Services({ onPick }) {
  const [tab, setTab] = useState('train')
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="flex items-center gap-3 text-sm tracking-[0.2em] text-olive"><Wave />服務方案</p>
          <h2 className={`mt-4 ${h2}`}>選一種適合你的開始</h2>
          <p className={`mt-4 max-w-2xl ${body}`}>體驗課後 7 天內購課可折抵 NT$800，續購同方案再享 95 折。開幕期間前 10 位學員，首次購課 9 折或加贈 30 分鐘放鬆。</p>
        </div>
        <div role="tablist" className="inline-flex rounded-full border border-stone-200 bg-white/70 p-1">
          {[['train', '一對一體適能指導'], ['relax', '運動按摩放鬆']].map(([id, t]) => (
            <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)}
              className={`h-10 rounded-full px-5 text-sm tracking-wide ${fade} ${tab === id ? 'bg-ink text-paper' : 'text-mute hover:text-ink'}`}>{t}</button>
          ))}
        </div>
      </div>
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES[tab].map(s => (
          <article key={s.id} className={`flex flex-col rounded-2xl border border-stone-200 bg-white/80 p-7 hover:border-stone-400 ${fade}`}>
            <div className="flex items-center gap-2 text-sm tracking-wide text-mute"><Clock size={15} />{s.mins}</div>
            <h3 className="mt-3 font-serif text-2xl font-semibold text-ink">{s.title}</h3>
            <p className="mt-3 text-sm leading-relaxed tracking-wide text-mute"><span className="text-ink">適合：</span>{s.who}</p>
            <ul className="mt-5 space-y-2.5 border-t border-stone-200 pt-5">
              {s.points.map(p => <li key={p} className="flex gap-2.5 text-[15px] leading-relaxed tracking-wide text-ink"><Check size={16} className="mt-1 shrink-0 text-olive" />{p}</li>)}
            </ul>
            <div className="mt-6 space-y-1.5 rounded-xl bg-oat p-4">
              {s.price.map(([l, v]) => <div key={l} className="flex items-baseline justify-between gap-3 text-sm tracking-wide"><span className="text-mute">{l}</span><span className="font-serif text-lg font-semibold tabular-nums text-ink">NT${fmt(v)}</span></div>)}
              {s.deals.length > 0 && <div className="!mt-3 border-t border-stone-300/70 pt-3 text-xs tracking-wide text-clay">多堂優惠</div>}
              {s.deals.map(([l, v]) => <div key={l} className="flex items-baseline justify-between gap-3 text-sm tracking-wide"><span className="text-mute">{l}</span><span className="shrink-0 font-medium tabular-nums text-ink">NT${fmt(v)}</span></div>)}
            </div>
            <button onClick={() => onPick(s.id)} className={`${btn} mt-6 w-full border border-ink text-ink hover:bg-ink hover:text-paper`}>選擇此方案預約</button>
          </article>
        ))}
      </div>
      <p className="mt-6 flex items-start gap-2 text-sm leading-relaxed tracking-wide text-mute"><Info size={16} className="mt-1 shrink-0" />場地費依上課地點另計，由學員負擔；到府服務（雙北地區）另加車馬費 NT$200–300。價格如有調整，以預約確認時為準。</p>
    </section>
  )
}

const EMBED_URL = 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ394VLKq-BdlitW_YJ-SDKBbX7thJMKSOUSFG6gwlzYXjMLVUgBp599809CoWTfCRdRgWEhu32h?gv=true'

function Booking({ opt, setOpt }) {
  const [copied, setCopied] = useState(false)
  const o = OPTIONS.find(x => x.id === opt) || OPTIONS[0]
  async function copy() { try { await navigator.clipboard.writeText(o.name); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { setCopied(false) } }
  return (
    <section id="booking" className="bg-oat">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <p className="flex items-center gap-3 text-sm tracking-[0.2em] text-olive"><Wave />預約時段</p>
        <h2 className={`mt-4 ${h2}`}>挑一個你方便的時間</h2>
        <p className={`mt-4 max-w-2xl ${body}`}>下方是即時的空檔，選好時段填完資料就會立刻保留，你也會收到確認信。目前開放週六、週日與平日晚上，最晚請在 24 小時前預約。</p>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-stone-200 bg-paper p-6">
              <label htmlFor="bk-opt" className="text-sm tracking-wide text-mute">你想預約的方案</label>
              <select id="bk-opt" value={o.id} onChange={e => setOpt(e.target.value)} className={`mt-2 h-12 w-full rounded-xl border border-stone-200 bg-white px-4 text-base tracking-wide text-ink outline-none focus:border-olive ${fade}`}>
                {OPTIONS.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}
              </select>
              <div className="mt-4 flex items-baseline justify-between"><span className="text-sm tracking-wide text-mute">費用</span><span className="font-serif text-2xl font-semibold tabular-nums text-ink">NT${fmt(o.price)}</span></div>
              <button type="button" onClick={copy} className={`${btn} mt-5 w-full border border-stone-300 text-sm text-ink hover:border-ink`}>{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? '已複製方案名稱' : '複製方案名稱'}</button>
              <p className="mt-3 text-xs leading-relaxed tracking-wide text-mute">在預約表單的「預約方案」欄位貼上即可。</p>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-paper p-6 text-sm leading-relaxed tracking-wide text-mute">
              <div className="flex gap-2"><MapPin size={16} className="mt-1 shrink-0 text-olive" />台北中山／松江南京、新北板橋江子翠，或到府服務（雙北地區，另加車馬費 NT$200–300）。</div>
              <div className="mt-3 flex gap-2"><ShieldCheck size={16} className="mt-1 shrink-0 text-olive" />取消或改期請於 24 小時前告知。</div>
              <div className="mt-3 flex gap-2"><MessageCircle size={16} className="mt-1 shrink-0 text-olive" />有問題可以先 LINE 詢問：{BRAND.line}</div>
            </div>
          </aside>
          <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white lg:col-span-8">
            <a href={BOOKING_URL} target="_blank" rel="noopener" className={`flex items-center justify-center gap-2 border-b border-stone-200 bg-olive py-4 text-[15px] font-medium tracking-wide text-white hover:bg-olive-dark sm:hidden ${fade}`}>用手機預約，點這裡開啟預約頁面<ArrowRight size={16} /></a>
            <iframe src={EMBED_URL} title="預約時段" loading="lazy" className="block h-[1180px] w-full border-0 sm:h-[1080px]" />
            <a href={BOOKING_URL} target="_blank" rel="noopener" className={`flex items-center justify-center gap-2 border-t border-stone-200 py-4 text-sm tracking-wide text-mute hover:text-ink ${fade}`}>預約表看不到嗎？在新分頁開啟<ArrowRight size={16} /></a>
          </div>
        </div>
      </div>
    </section>
  )
}

const FAQS = [
  ['第一次上課要準備什麼？', '穿著方便活動的衣服與運動鞋，帶水和毛巾即可。第一堂會先做動作檢測，了解你的活動習慣與目標。'],
  ['運動按摩前需要準備什麼？', '穿著寬鬆、有彈性的衣服（例如運動褲和 T 恤），方便調整姿勢；建議用餐後隔約一小時再進行，可以帶一條毛巾和水。如果有特別想放鬆的部位，或近期有受傷、懷孕、皮膚不適等情況，請在預約時先告訴我，我會調整施作方式或建議改期。'],
  ['取消或改期怎麼算？', '請於上課 24 小時前告知，方便安排其他學員的時段。'],
  ['套組可以退費嗎？', '可以。以單堂原價扣除已上堂數後，退還剩餘金額。'],
  ['運動按摩放鬆是醫療行為嗎？', '不是。本服務為體適能指導與運動按摩放鬆，不提供任何醫療行為。如有身體不適或正在就醫，請先諮詢醫師意見。'],
]

function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <p className="flex items-center gap-3 text-sm tracking-[0.2em] text-olive"><Wave />常見問題</p>
      <h2 className={`mt-4 ${h2}`}>上課前，你可能想知道</h2>
      <div className="mt-10 border-t border-stone-200">
        {FAQS.map(([q, a]) => (
          <details key={q} className="group border-b border-stone-200 py-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-lg font-semibold text-ink">{q}<span className={`text-2xl font-light text-mute group-open:rotate-45 ${fade}`} style={{ transition: 'transform .3s' }}>+</span></summary>
            <p className={`mt-3 max-w-2xl ${body}`}>{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-oat">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 py-14 sm:px-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <Mark className="h-12 w-12 shrink-0" />
            <div className="leading-none">
              <div className="font-serif text-2xl font-bold tracking-[0.16em] text-ink">AMADEUS</div>
              <div className="mt-2 h-px bg-clay/60" />
              <div className="mt-2 text-[10px] font-medium tracking-[0.22em] text-olive">FITNESS &amp; SPORT MASSAGE</div>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed tracking-wide text-mute">一對一體適能指導與運動按摩放鬆<br />台北中山・新北板橋・到府服務（雙北地區）</p>
        </div>
        <div className="space-y-3 text-sm tracking-wide">
          <a href={LINE_URL} target="_blank" rel="noopener" className={`flex items-center gap-2 text-ink hover:text-olive ${fade}`}><MessageCircle size={16} />LINE ID：{BRAND.line}</a>
          <a href={IG_URL} target="_blank" rel="noopener" className={`flex items-center gap-2 text-ink hover:text-olive ${fade}`}><Instagram size={16} />Instagram：@{BRAND.ig}</a>
        </div>
        <div><a href="#booking" className={`${btn} bg-olive text-white hover:bg-olive-dark`}>預約體驗課 NT$800</a></div>
      </div>
      <p className="border-t border-stone-200 px-5 py-5 text-center text-xs tracking-wide text-mute">本服務為體適能指導與運動按摩放鬆，非醫療行為。</p>
    </footer>
  )
}

export default function App() {
  const [opt, setOpt] = useState('trial')
  function pick(id) {
    setOpt(id)
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <div className="min-h-screen bg-paper font-sans text-ink antialiased">
      <Nav />
      <main>
        <Hero />
        <About />
        <Gallery />
        <Services onPick={pick} />
        <Booking opt={opt} setOpt={setOpt} />
        <Faq />
      </main>
      <Footer />
    </div>
  )
}
