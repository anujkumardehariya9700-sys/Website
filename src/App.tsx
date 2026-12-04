import { useEffect, useState } from 'react'
import {
  ArrowRight, Award, BookOpenCheck, CheckCircle2, ClipboardCheck, Compass, FileText, Globe, Mail,
  MapPin, Megaphone, Menu, MessageCircle, MonitorSmartphone, Newspaper, PenLine, Phone, PlayCircle,
  Quote, Star, Target, X,
} from 'lucide-react'
import chanakyaLogo from './assets/chanakya-logo.png'
import growthGraph from './assets/growth-graph.png'
import classroomPhoto from './assets/gurukul-classroom.jpg'
import familyPhoto from './assets/gurukul-family.jpg'
import { AboutPage, BlogsPage, ContactPage, CoursesPage, ExamsPage, PrivacyPage, TeachersPage, TermsPage } from './Pages'
import { CTABand, DeptCarousel, EnquiryForm, FAQ, FacultyCard, FeatureTabs, Leaders, SectionHeading } from './components'
import { blogArticles, brand, contact, departments, faculty, faqs, reviews } from './data'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Courses', href: '/courses' },
  { label: 'Faculty', href: '/teachers' },
  { label: 'Exams', href: '/exams' },
  { label: 'Study Desk', href: '/blogs' },
  { label: 'Contact', href: '/contact' },
]

function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar-inner">
        <div className="topbar-links">
          <a href={`tel:${contact.phones[0].tel}`}><Phone size={14} /> {contact.phones[0].label}</a>
          <a href={`tel:${contact.phones[1].tel}`} className="hide-sm"><Phone size={14} /> {contact.phones[1].label}</a>
          <a href={`mailto:${contact.email}`} className="hide-md"><Mail size={14} /> {contact.email}</a>
        </div>
        <span className="topbar-note">{brand.values.join(' • ')}</span>
      </div>
    </div>
  )
}

export function Header({ path }: { path: string }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const isActive = (href: string) => (href === '/' ? path === '/' : path.startsWith(href))
  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
      <div className="container nav-wrap">
        <a className="brand" href="/" aria-label={`${brand.name} home`}>
          <img className="brand-logo" src={chanakyaLogo} alt="" />
          <span className="brand-name"><b>{brand.short}</b><small>{brand.sub}</small></span>
        </a>
        <nav className={`nav-links${menuOpen ? ' open' : ''}`}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className={isActive(item.href) ? 'active' : ''} onClick={() => setMenuOpen(false)}>{item.label}</a>
          ))}
          <a className="btn btn-accent nav-cta" href="/contact">Enquire now</a>
        </nav>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

function NoticeTicker() {
  const notices = [
    'Admissions open — UPSC, MPPSC, MP SI, MP Police, Agniveer, SSC GD',
    'Teacher exams: Varg-3, Varg-2 & Varg-1 batches — enquire now',
    'UGC NET / SET & Assistant Professor preparation',
    'Weekly Test Series + Monthly Grand Test (OMR based)',
    'Free career counselling at Mahendra Takij Square, Barwani',
    `Call / WhatsApp: ${contact.phones.map((p) => p.label).join(' · ')}`,
  ]
  return (
    <div className="ticker" aria-label="Latest announcements">
      <span className="ticker-label"><Megaphone size={15} /> Updates</span>
      <div className="ticker-track">
        <div className="ticker-move">
          {[...notices, ...notices].map((n, i) => <span key={i}>{n}</span>)}
        </div>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="pill"><Award size={16} /> {brand.type} · Barwani (MP)</span>
          <h1>शून्य से <span className="hl">शिखर</span> तक का <span className="nowrap">सफर<img className="hero-graph" src={growthGraph} alt="" aria-hidden="true" /></span></h1>
          <p className="hero-lead">{brand.taglines[0]}</p>
          <p>{brand.name} is not just a coaching institute — it is a modern, disciplined and result-oriented institution for Civil Services and competitive exams.</p>
          <ul className="hero-points">
            <li><CheckCircle2 size={18} /> UPSC &amp; MPPSC</li>
            <li><CheckCircle2 size={18} /> MP SI, Police &amp; Agniveer</li>
            <li><CheckCircle2 size={18} /> Teacher exams &amp; NET/SET</li>
            <li><CheckCircle2 size={18} /> SSC, Banking &amp; Railway</li>
          </ul>
          <div className="hero-actions">
            <a className="btn btn-accent btn-lg" href="/courses">Explore courses <ArrowRight size={18} /></a>
            <a className="btn btn-outline-light btn-lg" href="/contact"><PlayCircle size={18} /> Free career counselling</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-img">
            <img src={classroomPhoto} alt="Students and faculty of Chanakya IAS Gurukul in the classroom" />
          </div>
          <div className="float-card fc-top"><span className="fc-icon gold"><MonitorSmartphone size={20} /></span><div><b>Smart classrooms</b><small>AC · CCTV · Digital board</small></div></div>
          <div className="float-card fc-bottom"><span className="fc-icon blue"><ClipboardCheck size={20} /></span><div><b>Weekly Test Series</b><small>+ Monthly Grand Test (OMR)</small></div></div>
        </div>
      </div>
    </section>
  )
}

function Values() {
  const items = [
    { hi: 'ज्ञान', en: 'Knowledge', text: 'Subject-expert faculty for every subject' },
    { hi: 'अनुशासन', en: 'Discipline', text: 'Attendance, monitoring & fixed study time' },
    { hi: 'मार्गदर्शन', en: 'Guidance', text: 'Personal mentorship & career counselling' },
    { hi: 'सफलता', en: 'Success', text: 'Tests, analysis & result-focused planning' },
  ]
  return (
    <section className="highlights">
      <div className="container highlights-grid">
        {items.map((i, n) => (
          <div className="highlight" key={i.en}>
            <span className="hl-icon value-num">{n + 1}</span>
            <div><b>{i.hi} <em>· {i.en}</em></b><small>{i.text}</small></div>
          </div>
        ))}
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section" id="about">
      <div className="container about-grid">
        <div className="about-visual">
          <img src={familyPhoto} alt="Chanakya IAS Gurukul students and faculty — the Gurukul family" loading="lazy" />
          <div className="about-badge"><Award size={26} /><span><b>हमारा गुरुकुल परिवार</b><small>Our Gurukul family</small></span></div>
        </div>
        <div>
          <SectionHeading eyebrow="About the Gurukul" title={<>Not just a coaching institute — <span className="hl">a complete learning institution.</span></>} />
          <p className="lead">चाणक्य IAS गुरुकुल केवल एक कोचिंग संस्थान नहीं, बल्कि एक आधुनिक, अनुशासित और परिणाम-आधारित Civil Services एवं Competitive Exams संस्थान है।</p>
          <p>From Civil Services to Police, Force, Teacher, Higher Education and central government exams — we bring expert faculty, quality study material, a regular test system and personal mentorship under one roof in Barwani.</p>
          <div className="about-points">
            <div><Target size={22} /><b>Our promise</b><small>{brand.promise}</small></div>
            <div><Compass size={22} /><b>Our belief</b><small>{brand.taglines[2]}</small></div>
          </div>
          <Leaders />
        </div>
      </div>
    </section>
  )
}

function Departments() {
  return (
    <section className="section bg-soft" id="departments">
      <div className="container">
        <div className="section-top">
          <SectionHeading eyebrow="Our departments · प्रमुख विभाग" title={<>One institute, <span className="hl">every major exam</span></>} copy="Choose your department to see the courses we run for it." />
          <a className="link-arrow" href="/courses">View all courses <ArrowRight size={17} /></a>
        </div>
        <DeptCarousel />
      </div>
    </section>
  )
}

function Features() {
  return (
    <section className="section" id="features">
      <div className="container">
        <SectionHeading center eyebrow="Gurukul features · संस्थान की विशेषताएँ" title={<>Everything you need to <span className="hl">succeed</span></>} copy="A complete system — from classrooms and study material to tests, library and mentorship." />
        <FeatureTabs />
      </div>
    </section>
  )
}

function LearningPath() {
  const steps = [
    { title: 'Career counselling', text: 'Understand your exam and choose the right department and course.' },
    { title: 'Classes & material', text: 'Expert classes, own study material, notes and current affairs.' },
    { title: 'Test & evaluation', text: 'Weekly tests, monthly grand test, ranking and progress report.' },
    { title: 'Mentorship & result', text: 'Personal monitoring, extra classes and interview guidance.' },
  ]
  return (
    <section className="section bg-navy" id="path">
      <div className="container">
        <SectionHeading center light eyebrow="Your journey" title={<>सपनों को संकल्प, <span className="hl">संकल्प को सफलता</span></>} />
        <ol className="path">
          {steps.map((s, i) => <li key={s.title}><span className="path-num">{i + 1}</span><h3>{s.title}</h3><p>{s.text}</p></li>)}
        </ol>
      </div>
    </section>
  )
}

function FacultySection() {
  return (
    <section className="section bg-soft" id="faculty">
      <div className="container">
        <div className="section-top">
          <SectionHeading eyebrow="Faculty · विषय विशेषज्ञ आचार्य" title={<>Learn from <span className="hl">subject experts</span></>} copy="Separate, experienced faculty for every subject." />
          <a className="link-arrow" href="/teachers">Faculty & team <ArrowRight size={17} /></a>
        </div>
        <div className="faculty-grid">{faculty.slice(0, 4).map((p) => <FacultyCard key={p.name} person={p} />)}</div>
      </div>
    </section>
  )
}

function Resources() {
  const items = [
    { icon: <Newspaper />, title: 'Current affairs', text: 'Weekly revision guides linked to the syllabus.', href: '/blogs/current-affairs-revision' },
    { icon: <FileText />, title: 'Exam pattern', text: 'Stage-wise structure of UPSC and MPPSC.', href: '/exams' },
    { icon: <PenLine />, title: 'Answer writing', text: 'A simple structure for stronger Mains answers.', href: '/blogs/mains-answer-writing' },
    { icon: <BookOpenCheck />, title: 'Study plans', text: 'Build a realistic weekly study routine.', href: '/blogs/weekly-upsc-study-plan' },
  ]
  return (
    <section className="section" id="resources">
      <div className="container">
        <SectionHeading center eyebrow="Free resources" title={<>Study <span className="hl">resources</span> for aspirants</>} copy="Free guides from our faculty to support your self-study." />
        <div className="resource-grid">
          {items.map((r) => <a className="resource-card" href={r.href} key={r.title}><span className="res-icon">{r.icon}</span><h3>{r.title}</h3><p>{r.text}</p><span className="res-link">Read now <ArrowRight size={15} /></span></a>)}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="section bg-soft" id="reviews">
      <div className="container">
        <SectionHeading center eyebrow="Student voices" title={<>What our <span className="hl">students</span> say</>} />
        <div className="review-grid">
          {reviews.map((r) => (
            <article className="review-card" key={r.name}>
              <Quote className="review-quote" size={34} />
              <div className="stars" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={16} fill="currentColor" />)}</div>
              <p>{r.text}</p>
              <div className="review-person"><span className={`avatar ${r.tone}`}>{r.initials}</span><span><b>{r.name}</b><small>{r.course}</small></span></div>
            </article>
          ))}
        </div>
        <p className="sample-note center">Sample reviews — replace with real student feedback before publishing.</p>
      </div>
    </section>
  )
}

function BlogSection() {
  return (
    <section className="section" id="blog">
      <div className="container">
        <div className="section-top">
          <SectionHeading eyebrow="Study desk" title={<>Latest <span className="hl">articles</span></>} copy="Strategy, exam updates and practical guidance for your preparation." />
          <a className="link-arrow" href="/blogs">All articles <ArrowRight size={17} /></a>
        </div>
        <div className="blog-grid">
          {blogArticles.slice(0, 3).map((a, i) => (
            <a className="blog-card" href={`/blogs/${a.slug}`} key={a.slug}>
              <div className={`blog-cover tone-${['navy', 'saffron', 'teal'][i]}`}><Newspaper size={34} /><span>{a.category}</span></div>
              <div className="blog-body"><small>{a.date} · {a.read}</small><h3>{a.title}</h3><span className="res-link">Read article <ArrowRight size={15} /></span></div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQSection() {
  return (
    <section className="section bg-soft" id="faq">
      <div className="container faq-grid">
        <div>
          <SectionHeading eyebrow="FAQs" title={<>Frequently asked <span className="hl">questions</span></>} copy="Can't find your answer? Call us or send an enquiry." />
          <FAQ items={faqs} />
        </div>
        <EnquiryForm compact />
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a className="brand" href="/"><img className="brand-logo" src={chanakyaLogo} alt="" /><span className="brand-name"><b>{brand.short}</b><small>{brand.sub}</small></span></a>
          <p>{brand.type} — {brand.promise}.</p>
          <span className="footer-verse">{brand.values.join(' • ')}</span>
        </div>
        <div className="footer-col">
          <h4>Quick links</h4>
          <a href="/about">About us</a><a href="/courses">Courses</a><a href="/teachers">Faculty &amp; team</a><a href="/exams">Exams</a><a href="/blogs">Study desk</a><a href="/contact">Contact</a>
        </div>
        <div className="footer-col">
          <h4>Departments</h4>
          {departments.map((d) => <a key={d.key} href={`/courses?dept=${d.key}`}>{d.name}</a>)}
        </div>
        <div className="footer-col">
          <h4>Contact us</h4>
          <a href={contact.maps} target="_blank" rel="noreferrer"><MapPin size={16} /> {contact.address}</a>
          {contact.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`}><Phone size={16} /> {p.label}</a>)}
          <a href={`mailto:${contact.email}`}><Mail size={16} /> {contact.email}</a>
          <a href={`https://${contact.website}`}><Globe size={16} /> {contact.website}</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {brand.name}. All rights reserved.</span>
        <div><a href="/privacy-policy">Privacy policy</a><a href="/terms">Terms &amp; conditions</a></div>
      </div>
    </footer>
  )
}

function FloatingActions() {
  return (
    <>
      <a className="wa-float" href={contact.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={26} /></a>
      <div className="mobile-bar">
        <a href={`tel:${contact.phones[0].tel}`}><Phone size={18} /> Call</a>
        <a href={contact.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp</a>
        <a href="/contact" className="mb-primary">Enquire now</a>
      </div>
    </>
  )
}

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/'
  const page =
    path === '/about' ? <AboutPage /> :
    path === '/courses' ? <CoursesPage /> :
    path === '/teachers' ? <TeachersPage /> :
    path === '/exams' ? <ExamsPage /> :
    path.startsWith('/blogs') ? <BlogsPage slug={path.split('/')[2]} /> :
    path === '/contact' ? <ContactPage /> :
    path === '/privacy-policy' ? <PrivacyPage /> :
    path === '/terms' ? <TermsPage /> :
    <><Hero /><Values /><About /><Departments /><Features /><LearningPath /><FacultySection /><Resources /><Testimonials /><BlogSection /><FAQSection /></>
  return (
    <>
      <TopBar />
      <Header path={path} />
      {path === '/' && <NoticeTicker />}
      <main>{page}{path !== '/contact' && <CTABand />}</main>
      <Footer />
      <FloatingActions />
    </>
  )
}
