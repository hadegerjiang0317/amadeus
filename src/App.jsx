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

const NAV = [['about', '關於我'], ['services', '服務方案'], ['booking', '預約時段'], ['faq', '常見問題']]

function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <div className="fixed inset-x-0 top-3 z-40 px-4">
      <nav className="mx-auto flex h-14 max-w-5xl items-center gap-4 rounded-full border border-stone-200 bg-paper/90 pl-5 pr-2 backdrop-blur">
        <a href="#top" className="font-serif text-lg font-semibold text-ink">{BRAND.name}<span className="ml-2 hidden text-xs font-normal tracking-wide text-mute sm:inline">{BRAND.tagline}</span></a>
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

function Studio() {
  return (
    <svg viewBox="0 0 600 560" className="h-full w-full" role="img" aria-label="灑進自然光的伸展空間：窗邊的瑜伽墊、滾筒、壺鈴與盆栽">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E8EEF0" /><stop offset="1" stopColor="#F7F3EA" /></linearGradient>
        <linearGradient id="beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF8E7" stopOpacity=".9" /><stop offset="1" stopColor="#FFF8E7" stopOpacity="0" /></linearGradient>
        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D9C7AC" /><stop offset="1" stopColor="#C9B392" /></linearGradient>
        <linearGradient id="kb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#57534E" /><stop offset="1" stopColor="#292524" /></linearGradient>
      </defs>
      <rect width="600" height="560" fill="#EDE7DC" />
      <rect x="0" y="0" width="600" height="380" fill="#F2EDE4" />
      {/* window */}
      <rect x="250" y="44" width="250" height="276" rx="6" fill="#E3DACB" />
      <rect x="262" y="56" width="226" height="252" fill="url(#sky)" />
      <path d="M262 250 Q320 214 380 236 T488 222 V308 H262Z" fill="#C8D3B8" />
      <path d="M262 272 Q340 246 410 268 T488 260 V308 H262Z" fill="#AFC09A" />
      <rect x="372" y="56" width="6" height="252" fill="#E3DACB" />
      <rect x="262" y="178" width="226" height="6" fill="#E3DACB" />
      {/* light beam onto floor */}
      <path d="M262 308 L488 308 L560 520 L170 520Z" fill="url(#beam)" />
      {/* floor */}
      <rect x="0" y="380" width="600" height="180" fill="url(#floor)" />
      <path d="M0 380 H600" stroke="#BFA888" strokeWidth="2" />
      <path d="M260 380 L330 520 L120 520 L180 380Z" fill="#F4E9D4" opacity=".55" />
      {[440, 480].map(y => <path key={y} d={`M0 ${y} H600`} stroke="#C2AB8A" strokeWidth="1" opacity=".5" />)}
      {/* shelf with towels */}
      <rect x="40" y="150" width="150" height="10" rx="2" fill="#B8A182" />
      <rect x="52" y="122" width="52" height="28" rx="6" fill="#F7F3EA" /><rect x="52" y="122" width="52" height="8" rx="4" fill="#fff" />
      <rect x="110" y="128" width="56" height="22" rx="6" fill="#B45309" opacity=".85" /><rect x="110" y="128" width="56" height="6" rx="3" fill="#C9772F" />
      {/* plant */}
      <path d="M92 380 L84 322 H140 L132 380Z" fill="#B45309" /><path d="M84 322 H140 L138 332 H86Z" fill="#9A4A0B" />
      <path d="M112 322 C90 280 60 270 50 240 C80 250 100 270 112 322Z" fill="#3F6212" />
      <path d="M112 322 C120 270 150 250 170 230 C168 268 140 290 112 322Z" fill="#4D7A18" />
      <path d="M112 322 C104 260 110 220 118 196 C132 236 126 280 112 322Z" fill="#5C8A24" />
      <ellipse cx="112" cy="382" rx="44" ry="6" fill="#A8916F" opacity=".6" />
      {/* yoga mat */}
      <path d="M150 470 L470 470 L500 420 L190 420Z" fill="#3F6212" />
      <path d="M150 470 L470 470 L470 478 L150 478Z" fill="#2F4A0D" />
      <path d="M190 420 L500 420 L496 427 L186 427Z" fill="#5C8A24" opacity=".6" />
      <ellipse cx="510" cy="440" rx="22" ry="24" fill="#4D7A18" /><ellipse cx="510" cy="440" rx="10" ry="12" fill="#2F4A0D" />
      {/* foam roller */}
      <ellipse cx="300" cy="500" rx="120" ry="8" fill="#A8916F" opacity=".5" />
      <rect x="210" y="452" width="170" height="40" rx="20" fill="#B45309" />
      <rect x="210" y="452" width="170" height="12" rx="6" fill="#D08A47" opacity=".8" />
      <ellipse cx="380" cy="472" rx="14" ry="20" fill="#9A4A0B" /><ellipse cx="380" cy="472" rx="6" ry="9" fill="#7C3A08" />
      {/* kettlebell */}
      <ellipse cx="540" cy="512" rx="34" ry="6" fill="#A8916F" opacity=".6" />
      <path d="M520 462 C520 436 560 436 560 462" stroke="#292524" strokeWidth="9" fill="none" />
      <circle cx="540" cy="484" r="28" fill="url(#kb)" />
      <ellipse cx="530" cy="474" rx="8" ry="5" fill="#fff" opacity=".18" />
      {/* water bottle */}
      <rect x="440" y="470" width="20" height="44" rx="6" fill="#E8EEF0" /><rect x="444" y="462" width="12" height="10" rx="3" fill="#57534E" />
      <rect x="440" y="486" width="20" height="14" fill="#C8D3B8" />
    </svg>
  )
}

function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-12 lg:pt-36">
      <div className="lg:col-span-5">
        <p className="text-sm tracking-[0.2em] text-olive">雙北・一對一</p>
        <h1 className="mt-5 font-serif text-[40px] font-semibold leading-[1.15] text-ink sm:text-[52px]">找回身體原本的<br />流暢與力量</h1>
        <p className={`mt-6 max-w-2xl text-[17px] ${body}`}>
          由陽明交大物理治療暨輔助科技學系學生、ACSM 認證私人教練親自帶課。從一次動作檢測開始，為你安排剛剛好的訓練與運動按摩放鬆。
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
      <div className="lg:col-span-7">
        <div className="aspect-[15/14] overflow-hidden rounded-2xl border border-stone-200 shadow-[0_1px_2px_rgba(28,25,23,.04)]"><Studio /></div>
      </div>
    </section>
  )
}

const TIMELINE = [
  { when: '2022', t: '進入國立陽明交通大學', d: '生物醫學暨工程學院 物理治療暨輔助科技學系，系統學習人體動作、運動科學與功能訓練。' },
  { when: '2025', t: '取得 ACSM 認證私人教練', d: '美國運動醫學會 ACSM Certified Personal Trainer，並持有國家體適能指導員 C 級與 CPR＋AED 證照。' },
  { when: '2026', t: '診所與輔具資源中心實習', d: '在台北的物理治療診所與新北市輔具資源中心，觀察不同族群日常活動的身體需求。' },
  { when: '2026–2027', t: '馬偕紀念醫院實習', d: '骨科、神經、心肺、小兒四個領域實習，持續到 2027 年 4 月。' },
]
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
          <div className="lg:col-span-5">
            <p className="text-sm tracking-[0.2em] text-olive">關於我</p>
            <h2 className={`mt-4 ${h2}`}>把運動科學，<br />放進你的日常</h2>
            <p className={`mt-6 max-w-2xl ${body}`}>我是 Amadeus。念了五年人體動作與運動相關的課程，也在醫院與診所實習，我發現很多人不是不想動，而是不知道從哪裡開始、怎樣才適合自己。</p>
            <p className={`mt-4 max-w-2xl ${body}`}>所以我的課不追求操到極限，而是先看懂你的身體習慣，再一步步加上力量與活動度。訓練之後，也可以用運動按摩讓緊繃的地方好好放鬆。</p>
          </div>
          <ol className="relative border-l border-stone-300 pl-8 lg:col-span-7">
            {TIMELINE.map(({ when, t, d }) => (
              <li key={t} className="relative pb-9 last:pb-0">
                <span className="absolute -left-[37px] top-1.5 h-[11px] w-[11px] rounded-full border-2 border-olive bg-oat" />
                <div className="text-sm tabular-nums tracking-wide text-clay">{when}</div>
                <div className="mt-1 font-serif text-xl font-semibold text-ink">{t}</div>
                <p className={`mt-2 max-w-2xl text-[15px] ${body}`}>{d}</p>
              </li>
            ))}
          </ol>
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

function Services({ onPick }) {
  const [tab, setTab] = useState('train')
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-sm tracking-[0.2em] text-olive">服務方案</p>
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
        <p className="text-sm tracking-[0.2em] text-olive">預約時段</p>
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
  ['取消或改期怎麼算？', '請於上課 24 小時前告知，方便安排其他學員的時段。'],
  ['套組可以退費嗎？', '可以。以單堂原價扣除已上堂數後，退還剩餘金額。'],
  ['運動按摩放鬆是醫療行為嗎？', '不是。本服務為體適能指導與運動按摩放鬆，不提供任何醫療行為。如有身體不適或正在就醫，請先諮詢醫師意見。'],
]

function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <p className="text-sm tracking-[0.2em] text-olive">常見問題</p>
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
          <div className="font-serif text-2xl font-semibold text-ink">{BRAND.name}</div>
          <p className="mt-2 text-sm leading-relaxed tracking-wide text-mute">一對一體適能指導與運動按摩放鬆<br />台北中山・新北板橋・到府服務（雙北地區）</p>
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
        <Services onPick={pick} />
        <Booking opt={opt} setOpt={setOpt} />
        <Faq />
      </main>
      <Footer />
    </div>
  )
}
