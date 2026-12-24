import { useState, FormEvent, ReactNode } from 'react'
import { motion, MotionConfig, useScroll, useTransform } from 'framer-motion'
import d from './data.json'

const skills = Object.values(d.skills).flat()
const rise = { initial: { opacity: 0, y: 70 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.1 }, transition: { duration: 0.8, ease: [0.2, 0.7, 0.2, 1] as [number, number, number, number] } }
function local(q: string) {
  const t = q.toLowerCase()
  const has = (r: RegExp) => r.test(t)
  const p = d.projects.find(x => t.replace(/[^a-z]/g, '').includes(x.name.toLowerCase().replace(/[^a-z]/g, '').slice(0, 5)))
  if (p) return `${p.name}: ${p.intro} Features: ${p.features.join(', ')}. Tech: ${p.tech.join(', ')}. GitHub: ${p.github}`
  if (has(/intern|experience|work/)) return 'Web Development Intern, Vaagai Infotech, Kumbakonam, May 11 – June 13, 2025.'
  if (has(/educat|college|study|degree/)) return 'B.Sc Computer Science, Government College for Women (A), Kumbakonam, 2026.'
  if (has(/skill|language|tech|python/)) return skills.join(', ')
  if (has(/project/)) return 'Projects: ' + d.projects.map(x => x.name).join(', ') + '. Ask me about any one.'
  if (has(/certif/)) return d.certifications.join(', ')
  if (has(/resume|\bcv\b/)) return 'Use View Resume or Download Resume in the Resume section.'
  if (has(/contact|email|linkedin|github|hire/)) return `Email: ${d.contact.email}. GitHub: ${d.contact.github}. LinkedIn: ${d.contact.linkedin}`
  if (has(/who|about|renuka|educat|college|study|degree/)) return d.about
  return "I don't know that yet. Ask about skills, projects, education, certification, resume or contact."
}

function Red() {
  type M = { who: string; text: string }
  const [open, setOpen] = useState(false), [q, setQ] = useState(''), [busy, setBusy] = useState(false)
  const [log, setLog] = useState<M[]>(() => JSON.parse(sessionStorage.getItem('red') || '[]'))
  const save = (m: M[]) => { setLog(m); sessionStorage.setItem('red', JSON.stringify(m)) }
  async function ask(e?: FormEvent, preset?: string) {
    e?.preventDefault()
    const q2 = preset ?? q
    if (!q2.trim() || busy) return
    const next = [...log, { who: 'You', text: q2 }]
    save(next); setQ(''); setBusy(true)
    let text = local(q2)
    try {
      const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: q2 }) })
      const j = await r.json(); if (r.ok && j.reply) text = j.reply
    } catch {}
    save([...next, { who: 'RED', text }]); setBusy(false)
  }
  return <>
    <button className="fab" onClick={() => setOpen(!open)} aria-expanded={open}>RED</button>
    <div className={'chat' + (open ? ' open' : '')}>
      <b>RED</b> <button onClick={() => save([])}>Clear</button>
      <div className="log" aria-live="polite">{log.map((m, i) => <p key={i} className={m.who}>{m.text}</p>)}{busy && <p>typing…</p>}</div>
      <div>{['Skills?', 'Projects?', 'Education?', 'Experience?'].map(x => <button key={x} onClick={() => ask(undefined, x)}>{x}</button>)}</div>
      <form onSubmit={ask}><input value={q} onChange={e => setQ(e.target.value)} aria-label="Ask RED" placeholder="Ask about Renuka" /><button>Send</button></form>
    </div>
  </>
}

function Page({ id, n, label, tone, children }: { id: string; n: number; label: string; tone: string; children: ReactNode }) {
  return <section id={id} className={'page ' + tone}>
    <div className="side"><small>/ PAGE {n}</small><span>{label}</span></div>
    <motion.div className="panel" {...rise}><b className="num" aria-hidden>{n}</b>{children}</motion.div>
  </section>
}

export default function App() {
  const [open, setOpen] = useState<number | null>(null)
  const [status, setStatus] = useState('')
  const { scrollY } = useScroll()
  const drift = useTransform(scrollY, [0, 800], [0, 160])
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = e.currentTarget, v = Object.fromEntries(new FormData(f)) as Record<string, string>
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(v) })
      if (!r.ok) throw 0
      f.reset(); setStatus('Message saved.')
    } catch {
      setStatus('Opening your email app. Press send there.')
      location.href = `mailto:${d.contact.email}?subject=${encodeURIComponent('Portfolio: ' + v.name)}&body=${encodeURIComponent(v.message + '\n\n' + v.email)}`
    }
  }
  return <MotionConfig reducedMotion="user">
    <nav><a href="#home">RENUKA DEVI©</a><div>{[['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'], ['experience', 'Journey'], ['certifications', 'Certificates'], ['contact', 'Contact']].map(([h, t]) => <a key={h} href={'#' + h}>{t}</a>)}</div></nav>
    <main>
      <header id="home">
        <motion.div className="word" aria-hidden style={{ y: drift }}>PO<br />RTF<br />OLIO</motion.div>
        <motion.div className="block" initial={{ x: '100%' }} animate={{ x: 0 }} transition={{ duration: 0.9 }}><b>1</b></motion.div>
        <motion.h1 {...rise}>RENUKA DEVI</motion.h1>
        <p>Python Developer / Generative AI Enthusiast</p>
        <a className="scroll" href="#about">SCROLL ↓</a>
      </header>
      <div className="meta"><span>ROLE →<br />Python Developer</span><span>FOCUS →<br />Generative AI</span><span>BASED →<br />Chennai</span></div>
      <Page id="about" n={2} label="WHO AM I" tone="smoke">
        <h2>WHO AM I?</h2>
        <div className="cols"><p>{d.about}</p><p>B.Sc Computer Science, Government College for Women (A), Kumbakonam, 2026. Web Development Intern at Vaagai Infotech.</p></div>
      </Page>
      <Page id="skills" n={3} label="THE TOOLKIT" tone="wine">
        <h2>THE<br />TOOLKIT</h2>
        {Object.entries(d.skills).map(([g, list]) => <div key={g}><h4>{g}</h4><ul className="team">{list.map(x => <li key={x}>{x}</li>)}</ul></div>)}
      </Page>
      <div id="projects">
        <motion.h2 className="giant" {...rise}>PRO<br />JECTS</motion.h2>
        {d.projects.map((p, i) => <article key={p.name} className={'project ' + (i % 2 ? 'light' : '')}>
          <motion.h3 {...rise}>{p.name}</motion.h3>
          <motion.a href={`/shots/${p.shots[0]}.jpg`} target="_blank" initial={{ clipPath: 'inset(0 100% 0 0)' }} whileInView={{ clipPath: 'inset(0 0% 0 0)' }} viewport={{ once: true }} transition={{ duration: 1 }}><img loading="lazy" src={`/shots/${p.shots[0]}.jpg`} alt={p.name + ' screenshot'} /></motion.a>
          <p>{p.intro}</p>
          <p>{p.tech.map(t => <span key={t} className="tag">{t}</span>)}</p>
          <button className="btn" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>{open === i ? 'Close' : 'Key features'}</button>
          <a className="btn" href={p.github} target="_blank">GitHub</a>{p.demo && <a className="btn" href={p.demo} target="_blank">Live</a>}
          {open === i && <motion.div {...rise}><ul>{p.features.map(f => <li key={f}>{f}</li>)}</ul>{p.shots.slice(1).map(s => <img key={s} src={`/shots/${s}.jpg`} alt={p.name + ' screenshot'} />)}</motion.div>}
        </article>)}
      </div>
      <Page id="experience" n={4} label="JOURNEY" tone="smoke">
        <h2>EXPERIENCE<br />& EDUCATION</h2>
        <div className="cols"><p><b>2025 · May 11 – June 13</b><br />Web Development Intern, Vaagai Infotech, Kumbakonam. Built and styled web pages with HTML, CSS and JavaScript.</p><p><b>2026</b><br />B.Sc Computer Science, Government College for Women (A), Kumbakonam. CGPA 7.65.</p></div>
      </Page>
      <Page id="certifications" n={5} label="CERTIFICATES" tone="wine">
        <h2>CERTIFICATE</h2>
        <ul>{d.certifications.map(c => <li key={c}>{c}</li>)}</ul>
      </Page>
      <Page id="resume" n={6} label="RESUME" tone="wine">
        <h2>RESUME</h2>
        <a className="btn" href="/resume.pdf" target="_blank">View Resume</a><a className="btn" href="/resume.pdf" download="Renuka_Devi_R_GenAI.pdf">Download PDF</a>
        <iframe src="/resume.pdf#toolbar=0&navpanes=0&view=FitH" title="Renuka resume preview" loading="lazy" />
      </Page>
      <Page id="contact" n={7} label="CONTACT" tone="smoke">
        <h2>SAY HELLO</h2>
        <p><a href={'mailto:' + d.contact.email}>{d.contact.email}</a><br /><a href={d.contact.github} target="_blank">GitHub</a> · <a href={d.contact.linkedin} target="_blank">LinkedIn</a> · Chennai, Tamil Nadu</p>
        <form onSubmit={send} className="contact"><input name="name" aria-label="Name" placeholder="Name" required /><input name="email" type="email" aria-label="Email" placeholder="Email" required /><textarea name="message" aria-label="Message" placeholder="Message" required /><button className="btn">Send</button></form>
        <p role="status">{status}</p>
      </Page>
      <footer><motion.h2 {...rise}>LET’S BUILD<br />SOMETHING.</motion.h2><small>© 2026 Renuka Devi Rathinavel</small></footer>
    </main>
    <Red />
  </MotionConfig>
}
