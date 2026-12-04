import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { ArrowRight, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, Home, Phone, Send } from 'lucide-react'
import {
  brand, contact, courses, deptByKey, departments, faculty, features, helpBg, orgChart,
  type Course, type DeptKey, type Department, type Faculty,
} from './data'

export function SectionHeading({ eyebrow, title, copy, center = false, light = false }: { eyebrow: string; title: ReactNode; copy?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={`section-heading${center ? ' center' : ''}${light ? ' light' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  )
}

export function PageHero({ title, crumb, description }: { title: string; crumb: string; description: string }) {
  return (
    <section className="page-hero">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="/"><Home size={14} /> Home</a><ChevronRight size={14} /><span>{crumb}</span>
        </nav>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  )
}

/* ---------- Departments & courses ---------- */

export function DeptCard({ dept }: { dept: Department }) {
  const Icon = dept.icon
  const count = courses.filter((c) => c.dept === dept.key).length
  return (
    <a className={`dept-card tone-${dept.tone}`} href={`/courses?dept=${dept.key}`}>
      <span className="card-bg" aria-hidden="true" style={{ backgroundImage: `url(${dept.photo})` }} />
      <span className="dept-icon"><Icon size={26} /></span>
      <div className="dept-text">
        <h3>{dept.name}</h3>
        <span className="dept-hindi">{dept.hindi}</span>
        <p>{dept.text}</p>
        <div className="chips">{dept.exams.map((e) => <span key={e}>{e}</span>)}</div>
      </div>
      <span className="dept-foot">{count} {count === 1 ? 'course' : 'courses'} <ArrowRight size={16} /></span>
    </a>
  )
}

function DeptHelpCard() {
  return (
    <a className="dept-card dept-help" href="/contact">
      <span className="card-bg" aria-hidden="true" style={{ backgroundImage: `url(${helpBg})` }} />
      <span className="dept-icon"><Phone size={24} /></span>
      <div className="dept-text">
        <h3>Not sure which exam?</h3>
        <span className="dept-hindi">निःशुल्क करियर काउंसलिंग</span>
        <p>Talk to our counsellors and get a goal-based study plan.</p>
      </div>
      <span className="dept-foot">Book free counselling <ArrowRight size={16} /></span>
    </a>
  )
}

export function DeptGrid() {
  return (
    <div className="dept-grid">
      {departments.map((d) => <DeptCard key={d.key} dept={d} />)}
      <DeptHelpCard />
    </div>
  )
}

/** Home-page slider: three cards in view, the centre one raised. Scroll, swipe or use the arrows. */
export function DeptCarousel() {
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(1)
  const [paused, setPaused] = useState(false)
  const total = departments.length + 1

  const goTo = useCallback((i: number, smooth = true) => {
    const el = track.current
    const slide = el?.children[i] as HTMLElement | undefined
    if (!el || !slide) return
    setActive(i)
    el.scrollTo({ left: slide.offsetLeft - (el.clientWidth - slide.offsetWidth) / 2, behavior: smooth ? 'smooth' : 'auto' })
  }, [])

  // Start with the second card centred so three cards fill the row.
  useEffect(() => { goTo(1, false) }, [goTo])

  // Track which card sits nearest the centre.
  useEffect(() => {
    const el = track.current
    if (!el) return
    const onScroll = () => {
      const mid = el.scrollLeft + el.clientWidth / 2
      let best = 0, dist = Infinity
      Array.from(el.children).forEach((c, i) => {
        const s = c as HTMLElement
        const d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - mid)
        if (d < dist) { dist = d; best = i }
      })
      setActive(best)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  // Autoplay every 3 s, looping back to the start. Pauses only while the mouse is over the
  // slider; after a touch it waits a few seconds and then carries on.
  const resumeTimer = useRef(0)
  useEffect(() => {
    if (paused) return
    const id = window.setTimeout(() => goTo((active + 1) % total), 3000)
    return () => window.clearTimeout(id)
  }, [active, paused, total, goTo])
  useEffect(() => () => window.clearTimeout(resumeTimer.current), [])

  const pause = () => { window.clearTimeout(resumeTimer.current); setPaused(true) }
  const resume = () => setPaused(false)
  const resumeLater = () => { window.clearTimeout(resumeTimer.current); resumeTimer.current = window.setTimeout(resume, 4000) }

  return (
    <div className="dept-carousel" onMouseEnter={pause} onMouseLeave={resume} onTouchStart={pause} onTouchEnd={resumeLater}>
      <div className="dc-track" ref={track}>
        {departments.map((d, i) => (
          <div key={d.key} className={`dc-slide${i === active ? ' is-active' : ''}`}><DeptCard dept={d} /></div>
        ))}
        <div className={`dc-slide${active === total - 1 ? ' is-active' : ''}`}><DeptHelpCard /></div>
      </div>
      <div className="dc-controls">
        <button className="dc-arrow" aria-label="Previous" onClick={() => goTo(Math.max(0, active - 1))} disabled={active === 0}><ChevronLeft size={20} /></button>
        <div className="dc-dots">
          {Array.from({ length: total }, (_, i) => (
            <button key={i} aria-label={`Go to card ${i + 1}`}className={i === active ? 'active' : ''} onClick={() => goTo(i)} />
          ))}
        </div>
        <button className="dc-arrow" aria-label="Next" onClick={() => goTo(Math.min(total - 1, active + 1))} disabled={active === total - 1}><ChevronRight size={20} /></button>
      </div>
    </div>
  )
}

export function CourseCard({ course }: { course: Course }) {
  const dept = deptByKey[course.dept]
  const Icon = dept.icon
  return (
    <article className="course-card">
      <div className={`course-head tone-${dept.tone}`}>
        <span className="card-bg" aria-hidden="true" style={{ backgroundImage: `url(${dept.photo})` }} />
        <span className="course-head-icon"><Icon size={24} /></span>
        <span className="course-dept">{dept.name}</span>
        {course.badge && <span className="course-badge">{course.badge}</span>}
      </div>
      <div className="course-body">
        <h3>{course.title}</h3>
        <span className="course-hindi">{course.hindi}</span>
        <p>{course.description}</p>
        <ul className="course-topics">
          {course.highlights.map((h) => <li key={h}><CheckCircle2 size={16} /> {h}</li>)}
        </ul>
        <div className="course-foot">
          <a className="btn btn-primary btn-sm" href={`/contact?course=${encodeURIComponent(course.title)}`}>Enquire now</a>
          <a className="course-call" href={`tel:${contact.phones[0].tel}`}><Phone size={15} /> Fees &amp; batch</a>
        </div>
      </div>
    </article>
  )
}

type Filter = 'all' | DeptKey

export function CourseExplorer() {
  const initial = new URLSearchParams(window.location.search).get('dept') as Filter | null
  const [active, setActive] = useState<Filter>(initial && initial in deptByKey ? initial : 'all')
  const list = courses.filter((c) => active === 'all' || c.dept === active)
  const select = (f: Filter) => {
    setActive(f)
    const url = f === 'all' ? '/courses' : `/courses?dept=${f}`
    window.history.replaceState(null, '', url)
  }
  return (
    <>
      <div className="filter-tabs" role="tablist" aria-label="Filter by department">
        <button role="tab" aria-selected={active === 'all'} className={active === 'all' ? 'active' : ''} onClick={() => select('all')}>All courses<span>{courses.length}</span></button>
        {departments.map((d) => (
          <button key={d.key} role="tab" aria-selected={active === d.key} className={active === d.key ? 'active' : ''} onClick={() => select(d.key)}>
            {d.name}<span>{courses.filter((c) => c.dept === d.key).length}</span>
          </button>
        ))}
      </div>
      <div className="course-grid">{list.map((c) => <CourseCard key={c.slug} course={c} />)}</div>
    </>
  )
}

/* ---------- Features ---------- */

export function FeatureTabs() {
  const [active, setActive] = useState(0)
  const f = features[active]
  const Icon = f.icon
  return (
    <div className="feature-tabs">
      <div className="feature-list" role="tablist" aria-label="Institute features">
        {features.map((item, i) => {
          const I = item.icon
          return (
            <button key={item.title} role="tab" aria-selected={active === i} className={active === i ? 'active' : ''} onClick={() => setActive(i)}>
              <I size={20} /><span>{item.title}</span><ChevronRight size={18} className="ft-arrow" />
            </button>
          )
        })}
      </div>
      <div className="feature-panel" role="tabpanel">
        <span className="fp-num">{String(active + 1).padStart(2, '0')}</span>
        <span className="fp-icon"><Icon size={30} /></span>
        <h3>{f.title}</h3>
        <span className="fp-hindi">{f.hindi}</span>
        <ul>{f.points.map((p) => <li key={p}><CheckCircle2 size={18} /> {p}</li>)}</ul>
      </div>
    </div>
  )
}

export function FeatureGrid() {
  return (
    <div className="feature-grid">
      {features.map((f, i) => {
        const Icon = f.icon
        return (
          <article className="feature-card" key={f.title}>
            <div className="fc-head"><span className="why-icon"><Icon /></span><span className="why-num">{String(i + 1).padStart(2, '0')}</span></div>
            <h3>{f.title}</h3>
            <span className="fp-hindi">{f.hindi}</span>
            <ul>{f.points.map((p) => <li key={p}><CheckCircle2 size={16} /> {p}</li>)}</ul>
          </article>
        )
      })}
    </div>
  )
}

/* ---------- Faculty & team ---------- */

export function Avatar({ person, large = false }: { person: Faculty; large?: boolean }) {
  const cls = `avatar${large ? ' avatar-lg' : ''} ${person.color}${person.photo ? ' has-photo' : ''}`
  return person.photo
    ? <span className={cls}><img src={person.photo} alt={person.name} loading="lazy" /></span>
    : <span className={cls}>{person.initials}</span>
}

const leaderRoles: Record<string, string> = { 'Dr. Anuj Kumar': 'Director', 'Mr. Ashish Mehra': 'Founder', 'Prof. Urmila Rawat': 'Administration Head' }

export function Leaders() {
  return (
    <div className="leaders">
      {faculty.filter((p) => p.name in leaderRoles).map((p) => (
        <div key={p.name}><Avatar person={p} /><span><b>{p.name}</b><small>{leaderRoles[p.name]}</small></span></div>
      ))}
    </div>
  )
}

export function FacultyCard({ person }: { person: Faculty }) {
  return (
    <article className="faculty-card">
      <Avatar person={person} large />
      <h3>{person.name}</h3>
      <span className="faculty-subject">{person.subject}</span>
      <p className="faculty-qual">{person.hindi}</p>
      {person.role && <span className="faculty-exp">{person.role}</span>}
    </article>
  )
}

function OrgBox({ title, hindi, people, variant = '' }: { title: string; hindi: string; people?: string[]; variant?: string }) {
  return (
    <div className={`org-box ${variant}`}>
      <b>{title}</b>
      <small>{hindi}</small>
      {people && people.length > 0 && <div className="org-people">{people.map((p) => <span key={p}>{p}</span>)}</div>}
    </div>
  )
}

export function OrgChart() {
  return (
    <div className="org-chart">
      <OrgBox {...orgChart.top} variant="org-top" />
      <div className="org-row two">{orgChart.heads.map((h) => <OrgBox key={h.title} {...h} variant="org-head" />)}</div>
      <div className="org-row four">{orgChart.teams.map((t) => <OrgBox key={t.title} {...t} />)}</div>
      <OrgBox {...orgChart.base} variant="org-base" />
    </div>
  )
}

/* ---------- FAQ ---------- */

export function FAQ({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="faq-list">
      {items.map((item, i) => (
        <div className={`faq-item${open === i ? ' open' : ''}`} key={item.q}>
          <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <span>{item.q}</span><ChevronDown size={20} />
          </button>
          <div className="faq-answer"><p>{item.a}</p></div>
        </div>
      ))}
    </div>
  )
}

/* ---------- Enquiry ---------- */

export function EnquiryForm({ compact = false, title = 'Book a free career counselling' }: { compact?: boolean; title?: string }) {
  const [submitted, setSubmitted] = useState(false)
  const preset = new URLSearchParams(window.location.search).get('course') ?? ''

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Course enquiry — ${brand.name}`)
    const lines = ['name', 'phone', 'email', 'course', 'message']
      .filter((k) => data.get(k))
      .map((k) => `${k[0].toUpperCase() + k.slice(1)}: ${data.get(k)}`)
    setSubmitted(true)
    window.location.href = `mailto:${contact.email}?cc=${contact.directorEmail}&subject=${subject}&body=${encodeURIComponent(lines.join('\n'))}`
  }

  return (
    <form className={`enquiry-form${compact ? ' compact' : ''}`} onSubmit={handleSubmit}>
      <h3>{title}</h3>
      <p className="form-sub">Share your details and our counsellor will get back to you.</p>
      <div className="form-row">
        <label>Full name *<input name="name" required placeholder="Your name" /></label>
        <label>Mobile number *<input name="phone" type="tel" required placeholder="10-digit number" pattern="[0-9+() -]{8,18}" /></label>
      </div>
      {!compact && <label>Email address<input name="email" type="email" placeholder="you@example.com" /></label>}
      <label>Course / exam
        <select name="course" defaultValue={courses.some((c) => c.title === preset) ? preset : ''}>
          <option value="">Not decided yet</option>
          {departments.map((d) => (
            <optgroup key={d.key} label={d.name}>
              {courses.filter((c) => c.dept === d.key).map((c) => <option key={c.slug}>{c.title}</option>)}
            </optgroup>
          ))}
        </select>
      </label>
      {!compact && <label>Your question<textarea name="message" rows={4} placeholder="What would you like to know?" /></label>}
      <label className="consent"><input type="checkbox" required /><span>I agree to be contacted and have read the <a href="/privacy-policy">Privacy Policy</a>.</span></label>
      {submitted && <p className="form-success"><CheckCircle2 size={17} /> Your email app should open with your enquiry. Press send to complete it.</p>}
      <button className="btn btn-accent btn-block" type="submit"><Send size={16} /> Send enquiry</button>
      <small className="form-note">Opens your email app — nothing is sent until you press send.</small>
    </form>
  )
}

export function CTABand() {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <div>
          <span className="eyebrow">Admissions open · Barwani</span>
          <h2>{brand.taglines[0]}</h2>
          <p>Talk to our counsellors about the right course, batch timings and fees for your target exam.</p>
        </div>
        <div className="cta-actions">
          <a className="btn btn-accent btn-lg" href="/contact">Book free counselling <ArrowRight size={18} /></a>
          <a className="btn btn-ghost-light btn-lg" href={`tel:${contact.phones[0].tel}`}><Phone size={18} /> {contact.phones[0].label}</a>
        </div>
      </div>
    </section>
  )
}
