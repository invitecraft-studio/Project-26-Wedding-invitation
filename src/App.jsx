import { useCallback, useEffect, useRef, useState } from 'react'
import { W } from './data.js'

let actx
function swish() {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)()
    const n = actx.sampleRate * 0.5, b = actx.createBuffer(1, n, actx.sampleRate), d = b.getChannelData(0)
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / n)
    const s = actx.createBufferSource(); s.buffer = b
    const f = actx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1700
    const g = actx.createGain(); g.gain.value = 0.07
    s.connect(f).connect(g).connect(actx.destination); s.start()
  } catch { /* sound is optional */ }
}

const Letters = ({ text, base = 0 }) =>
  text.split('').map((c, i) => c === ' ' ? ' ' : <span key={i} className="lt" style={{ '--i': base + i }}>{c}</span>)

const Corner = ({ c }) => (
  <svg className={`cn ${c}`} viewBox="0 0 80 80" aria-hidden="true">
    <path pathLength="1" d="M4 76V22C4 11 11 4 22 4H76" />
    <path pathLength="1" d="M14 76V30c0-9 7-16 16-16h46" />
    <path pathLength="1" d="M24 24c9 0 13 4 13 13M24 24c0 9 4 13 13 13" />
  </svg>
)
const Frame = () => ['c-tl', 'c-tr', 'c-bl', 'c-br'].map(c => <Corner key={c} c={c} />)

const Orn = () => (
  <svg className="orn draw" viewBox="0 0 240 24" aria-hidden="true">
    <path pathLength="1" d="M0 12H98M142 12H240" />
    <path pathLength="1" d="M120 2c7 6 7 14 0 20-7-6-7-14 0-20zM106 12c6-6 10-6 14 0M134 12c-6-6-10-6-14 0" />
  </svg>
)

const Gopuram = () => (
  <svg className="gop draw" viewBox="0 0 120 134" aria-hidden="true">
    <path pathLength="1" d="M8 130h104M16 130v-22h88v22M26 108V88h68v20M36 88V70h48v18M45 70V54h30v16M53 54V42h14v12M60 42V26M56 26h8M52 16l8-12 8 12z" />
    <path pathLength="1" d="M46 130v-22M60 130v-22M74 130v-22M34 88v-18M86 88v-18M24 108v-20M96 108v-20" />
  </svg>
)

const BACKS = ['శ్రీ వేంకటేశ్వరాయ నమః', 'శుభమస్తు', 'శుభం భూయాత్']
const Back = ({ n }) => (
  <div className="bk paper"><Frame />
    <svg className="lotus" viewBox="0 0 100 60" aria-hidden="true"><path d="M50 56C34 50 30 30 50 6c20 24 16 44 0 50zM50 56C30 56 14 44 8 24c18 2 30 12 42 32zM50 56c20 0 36-12 42-32-18 2-30 12-42 32z" /></svg>
    <p className="te">{n === 0 ? BACKS[0] : BACKS[1 + (n % 2)]}</p>
  </div>
)

function useCountdown(t) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id) }, [])
  const s = Math.max(0, Math.floor((new Date(t) - now) / 1000))
  return [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]
}
function Countdown() {
  const v = useCountdown(W.dateISO)
  const L = ['Days', 'Hours', 'Minutes', 'Seconds']
  return <div className="cd a" style={{ '--d': '.9s' }}>{v.map((n, i) => <div className="cb" key={i} style={{ '--k': i }}><b key={n} className="tick">{String(n).padStart(2, '0')}</b><span>{L[i]}</span></div>)}</div>
}



const TNUM = ['౧', '౨', '౩', '౪']
function Events({ on }) {
  const [k, setK] = useState(0)
  const [auto, setAuto] = useState(true)
  useEffect(() => {
    if (!on || !auto) return
    const id = setInterval(() => setK(x => (x + 1) % W.events.length), 3600)
    return () => clearInterval(id)
  }, [on, auto])
  const e = W.events[k]
  return (
    <>
      <div className="meds a" style={{ '--d': '.4s' }} role="tablist" aria-label="Wedding events">
        {W.events.map((x, i) => (
          <button key={x.name} role="tab" aria-selected={i === k} aria-label={x.name} className={i === k ? 'on' : ''}
            onClick={() => { setAuto(false); setK(i) }}><span className="te">{TNUM[i]}</span></button>
        ))}
      </div>
      <div className="evc" key={k}>
        <h3 className="serif">{e.name}</h3>
        <time>{e.when}</time>
        <p>{e.note}</p>
      </div>
      <div className="prog" aria-hidden="true">{auto && <i key={k} />}</div>
    </>
  )
}

function Sun({ state }) {
  return (
    <svg key={state} className={`sun ${state}`} viewBox="0 0 200 112" aria-hidden="true">
      <defs><clipPath id="above"><rect x="0" y="0" width="200" height="100" /></clipPath></defs>
      <path className="arc" d="M20 100A80 80 0 0 1 180 100" />
      <path className="hz" d="M4 100H196" />
      <g clipPath="url(#above)">
        <g className="mv">
          <circle className="halo" cx="20" cy="100" r="17" />
          <g className="rays">{Array.from({ length: 12 }, (_, i) => <line key={i} x1="20" y1="84" x2="20" y2="89" transform={`rotate(${i * 30} 20 100)`} />)}</g>
          <circle className="disc" cx="20" cy="100" r="8" />
        </g>
      </g>
    </svg>
  )
}

function Rsvp() {
  const [name, setName] = useState('')
  const [n, setN] = useState(2)
  const [yes, setYes] = useState(true)
  const who = name.trim() || 'We'
  const msg = yes
    ? `Namaste! ${who} will be joyfully attending the wedding of ${W.groom} & ${W.bride} on 20 January 2027 in Tirupati. Number of guests: ${n}.`
    : `Namaste! ${who} cannot attend the wedding of ${W.groom} & ${W.bride}, but sends heartfelt blessings.`
  const link = `https://wa.me/${W.whatsapp}?text=` + encodeURIComponent(msg)
  return (
    <form className="rsvp a" style={{ '--d': '.7s' }} onSubmit={(e) => e.preventDefault()}>
      <label className="fld"><span>Your name</span>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="For example, Ravi Kumar" autoComplete="name" />
      </label>
      <div className="chips">
        <button type="button" className={yes ? 'on' : ''} onClick={() => setYes(true)}>Joyfully attending</button>
        <button type="button" className={!yes ? 'on' : ''} onClick={() => setYes(false)}>Sending blessings</button>
      </div>
      {yes && (
        <div className="step"><span>Guests</span>
          <button type="button" aria-label="Fewer guests" onClick={() => setN(Math.max(1, n - 1))}>−</button>
          <b>{n}</b>
          <button type="button" aria-label="More guests" onClick={() => setN(Math.min(10, n + 1))}>+</button>
        </div>
      )}
      <a className="btn" href={link} target="_blank" rel="noreferrer">Send reply on WhatsApp</a>
    </form>
  )
}

function Diyas({ lamps, setLamps }) {
  const all = lamps.every(Boolean)
  return (
    <>
      <p className="serif it sm a" key={all} style={{ '--d': '.5s', minHeight: 'calc(var(--u)*11)', maxWidth: '78%' }}>
        {all ? 'The lamps are lit. May every home be blessed.' : 'Tap each diya to light the lamp'}
      </p>
      <div className={`lamps a ${all ? 'all' : ''}`} style={{ '--d': '.7s' }}>
        {lamps.map((l, i) => (
          <button key={i} className={`diya ${l ? 'lit' : ''}`} aria-pressed={l} aria-label={`Light diya ${i + 1}`}
            onClick={() => setLamps(lamps.map((x, j) => (j === i ? true : x)))}><i className="fl" /><i className="bowl" /></button>
        ))}
      </div>
    </>
  )
}

export default function App() {
  const [cur, setCur] = useState(0)
  const [snd, setSnd] = useState(true)
  const [lamps, setLamps] = useState([false, false, false, false, false])
  const curR = useRef(0), busy = useRef(false), sndR = useRef(true), sx = useRef(null), swiped = useRef(false)
  useEffect(() => { sndR.current = snd }, [snd])

  const map = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(W.venue + ' ' + W.address)

  const pages = [
    // 0 cover
    <div className="pg cover" key="0"><div className="bg" style={{ backgroundImage: 'url(/images/intro.jpg)' }} />
      {Array.from({ length: 16 }, (_, i) => <span key={i} className="dust" style={{ left: (i * 61) % 100 + '%', animationDelay: i * 0.7 + 's', animationDuration: 7 + (i % 5) + 's' }} />)}
      <p className="te gold a" style={{ '--d': '.2s' }}>శుభ వివాహం</p>
      <div className="a" style={{ '--d': '.5s' }}><div className="wax"><i /><span className="te">శ్రీ</span></div></div>
      <p className="serif it sm a" style={{ '--d': '.8s', maxWidth: '76%' }}>Together with our families, we invite you to the wedding of</p>
      <h1 className="serif cvn a" style={{ '--d': '1.1s' }}><span className="foil">{W.groom}</span><em>&amp;</em><span className="foil">{W.bride}</span></h1>
      <p className="serif sm a" style={{ '--d': '1.4s' }}>20 January 2027 &nbsp;|&nbsp; Tirupati</p>
      <p className="tap a" style={{ '--d': '1.8s' }}>Tap to open</p>
      <i className="curl" />
    </div>,
    // 1 hero
    <div className="pg hero" key="1"><div className="bg" style={{ backgroundImage: 'url(/images/hero.jpg)' }} />
      <p className="te shim a" style={{ '--d': '.1s' }}>శుభ వివాహం</p>
      <p className="serif it sm a" style={{ '--d': '.3s' }}>With the blessings of Lord Venkateswara</p>
      <h1 className="serif nm"><Letters text={W.groom} base={4} /></h1>
      <span className="serif amp a" style={{ '--d': '1.2s' }}>&amp;</span>
      <h1 className="serif nm"><Letters text={W.bride} base={12} /></h1>
      <p className="serif dt a" style={{ '--d': '2s' }}>{W.dateLabel}</p>
      <p className="serif it sm a" style={{ '--d': '2.2s' }}>{W.city}</p>
      <i className="curl" />
    </div>,
    // 2 invitation
    <div className="pg paper" key="2"><Frame />
      <p className="te gold a" style={{ '--d': '.1s' }}>శ్రీ</p>
      <p className="serif it sm a" style={{ '--d': '.3s', maxWidth: '80%' }}>Together with our families, we joyfully invite you to the marriage of</p>
      <div className="arch a" style={{ '--d': '.5s' }}><img src="/images/couple.jpg" alt="Illustration of the couple on a staircase" /></div>
      <h2 className="serif nm2 a" style={{ '--d': '.8s' }}>Chi. {W.groom}</h2>
      <span className="serif amp2 a" style={{ '--d': '.9s' }}>weds</span>
      <h2 className="serif nm2 a" style={{ '--d': '1s' }}>Chi. Sou. {W.bride}</h2>
      <i className="curl" />
    </div>,
    // 3 muhurtham
    <div className="pg paper mid" key="3"><Frame />
      <Sun state={cur === 3 ? 'go' : cur > 3 ? 'done' : ''} />
      <p className="serif it sm a" style={{ '--d': '.2s' }}>The auspicious muhurtham</p>
      <p className="serif big a" style={{ '--d': '.4s' }}>20</p>
      <p className="serif h a" style={{ '--d': '.6s' }}>January 2027</p>
      <p className="sm a" style={{ '--d': '.7s' }}>Wednesday, 7:42 AM</p>
      <Countdown />
      <i className="curl" />
    </div>,
    // 4 celebrations
    <div className="pg paper" key="4"><Frame />
      <Orn />
      <h2 className="serif h a" style={{ '--d': '.2s' }}>The celebrations</h2>
      <Events on={cur === 4} />
      <i className="curl" />
    </div>,
    // 5 venue
    <div className="pg paper mid" key="5"><Frame />
      <Gopuram />
      <p className="serif it sm a" style={{ '--d': '.4s' }}>Held at the foothills of the Seven Hills</p>
      <h2 className="serif h a" style={{ '--d': '.6s' }}>{W.venue}</h2>
      <p className="sm a" style={{ '--d': '.8s', maxWidth: '78%' }}>{W.address}</p>
      <a className="btn a" style={{ '--d': '1s' }} href={map} target="_blank" rel="noreferrer">Get directions</a>
      <i className="curl" />
    </div>,
    // 6 rsvp
    <div className="pg paper" key="6"><Frame />
      <p className="serif h a" style={{ '--d': '.2s' }}>Will you join us?</p>
      <div className="arch sm a" style={{ '--d': '.4s' }}><img src="/images/blessing.jpg" alt="Illustration of a couple with a bouquet" /></div>
      <Rsvp />
      <i className="curl" />
    </div>,
    // 7 closing
    <div className={`pg end ${lamps.every(Boolean) ? 'lit' : ''}`} key="7"><div className="bg" style={{ backgroundImage: 'url(/images/footer.jpg)' }} />
      {lamps.every(Boolean) && Array.from({ length: 16 }, (_, i) => <i key={i} className="spk" style={{ '--x': Math.round(Math.cos(i * 0.3927) * (i % 2 ? 150 : 100)) + 'px', '--y': Math.round(Math.sin(i * 0.3927) * (i % 2 ? 150 : 100)) + 'px' }} />)}
      <p className="te gold a" style={{ '--d': '.2s' }}>శుభం భూయాత్</p>
      <h2 className="serif h a" style={{ '--d': '.35s' }}>Your presence is our greatest blessing</h2>
      <Diyas lamps={lamps} setLamps={setLamps} />
      <p className="serif it sm a" style={{ '--d': '.9s' }}>{W.groom} &amp; {W.bride}</p>
      <div className="credit a" style={{ '--d': '1s' }}>
        <p>Designed and developed by</p>
        <a href="https://www.instagram.com/invitecraftlove" target="_blank" rel="noreferrer">InviteCraft</a>
        <p className="tiny">@invitecraftlove · Custom invitation websites</p>
      </div>
      <button className="btn a" style={{ '--d': '1.1s' }} onClick={() => { setLamps([false, false, false, false, false]); turn(0) }}>Read again</button>
    </div>,
  ]
  const N = pages.length

  const turn = useCallback((to) => {
    const n = Math.min(Math.max(to, 0), N - 1)
    if (busy.current || n === curR.current) return
    busy.current = true; curR.current = n; setCur(n)
    if (sndR.current) swish()
    setTimeout(() => { busy.current = false }, 1150)
  }, [N])

  useEffect(() => {
    const k = (e) => {
      if (e.target.closest && e.target.closest('input,textarea')) return
      if (['ArrowRight', 'ArrowDown', ' ', 'PageDown'].includes(e.key)) { e.preventDefault(); turn(curR.current + 1) }
      if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); turn(curR.current - 1) }
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [turn])

  const onTap = (e) => {
    if (swiped.current) { swiped.current = false; return }
    if (e.target.closest('a,button,input,label,form')) return
    const r = e.currentTarget.getBoundingClientRect()
    turn(curR.current + (e.clientX - r.left < r.width * 0.2 ? -1 : 1))
  }
  const onEnd = (e) => {
    if (sx.current == null) return
    const dx = e.changedTouches[0].clientX - sx.current; sx.current = null
    if (Math.abs(dx) > 50) { swiped.current = true; turn(curR.current + (dx < 0 ? 1 : -1)) }
  }

  return (
    <div className="stage">
      <div className={`book ${cur > 0 ? 'open' : ''}`} onClick={onTap}
        onTouchStart={(e) => { sx.current = e.touches[0].clientX }} onTouchEnd={onEnd}>
        {pages.map((p, i) => (
          <div key={i} className={`leaf ${i < cur ? 'past' : ''} ${i === cur ? 'cur' : ''}`} style={{ zIndex: N - i }}>
            <section className="face front" aria-hidden={i !== cur}>{p}</section>
            <div className="face back"><Back n={i} /></div>
          </div>
        ))}
      </div>
      {cur > 0 && (
        <nav className="nav" aria-label="Page navigation">
          <button onClick={() => turn(cur - 1)} aria-label="Previous page" disabled={cur === 0}>‹</button>
          <span className="dots">{pages.map((_, i) => <i key={i} className={i === cur ? 'on' : ''} />)}</span>
          <button onClick={() => turn(cur + 1)} aria-label="Next page" disabled={cur === N - 1}>›</button>
          <button className="snd" onClick={() => setSnd(!snd)} aria-label="Toggle page sound">{snd ? '♪' : '–'}</button>
        </nav>
      )}
    </div>
  )
}
