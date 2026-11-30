import { useState } from 'react'
import { BlogsPage, ContactPage, CoursesPage, ExamsPage, PrivacyPage, TeachersPage, TermsPage } from './Pages'
import chanakyaLogo from './assets/chanakya logo .png'
import {
  ArrowDown, ArrowRight, ArrowUpRight, BookOpen, ClipboardCheck,
  Clock3, GraduationCap, Menu, Star, X, Newspaper, MapPin,
} from 'lucide-react'

type Course = { tag: string; title: string; detail: string; duration: string; image: string }

const courses: Course[] = [
  { tag: 'UPSC · FOUNDATION', title: 'The Civil Services\nFoundation Course', detail: 'A strong start for a bigger purpose. Build your understanding from the ground up.', duration: '12 months', image: 'photo-1503676260728-1c00da094a0b' },
  { tag: 'UPSC · PRELIMS + MAINS', title: 'Integrated General\nStudies Programme', detail: 'One considered plan for every stage of the Civil Services examination.', duration: '10 months', image: 'photo-1524995997946-a1c2e315a42f' },
  { tag: 'STATE PSC · FOUNDATION', title: 'State Civil Services\nPreparation', detail: 'Focused preparation, grounded in the history and priorities of your state.', duration: '8 months', image: 'photo-1455390582262-044cdead277a' },
]

function Button({ children, href = '#courses', variant = 'dark', className = '' }: { children: React.ReactNode; href?: string; variant?: 'dark' | 'light' | 'outline'; className?: string }) {
  return <a className={`button button-${variant} ${className}`} href={href}>{children}<ArrowUpRight size={16} strokeWidth={1.7} /></a>
}

function SectionHeading({ eyebrow, title, copy, light = false }: { eyebrow: string; title: React.ReactNode; copy?: string; light?: boolean }) {
  return <div className={`section-heading ${light ? 'heading-light' : ''}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  return <header className="site-header"><div className="container nav-wrap">
    <a className="brand" href="/" aria-label="Chanakya IAS Academy home" onClick={closeMenu}><img className="brand-logo" src={chanakyaLogo} alt="" /><span className="brand-name"><b>CHANAKYA</b><small>IAS ACADEMY</small></span></a>
    <button className="mobile-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
    <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'}><a onClick={closeMenu} href="/#about">Institute</a><a onClick={closeMenu} href="/#courses">Courses</a><a onClick={closeMenu} href="/exams">Exams</a><a onClick={closeMenu} href="/teachers">Teachers</a><a onClick={closeMenu} href="/#reviews">Reviews</a><a onClick={closeMenu} href="/blogs">Blogs</a><Button href="/contact" className="nav-cta">Contact</Button></nav>
  </div></header>
}

function Hero() {
  return <section className="hero" id="home"><div className="hero-grid" /><div className="container hero-layout"><div className="hero-copy"><div className="hero-label"><span className="live-dot" /> UPSC &amp; STATE PSC COACHING · BARWANI</div><h1>Prepare with clarity.<br /><em>Serve with purpose.</em></h1><p className="hero-sub">A focused path to Civil Services starts with strong concepts, consistent practice and the right guidance.</p><p className="hero-text">Explore UPSC and State PSC courses with a structured study plan, classroom learning, mock tests and personal academic support.</p><div className="hero-actions"><Button href="#courses">Explore courses</Button><a className="text-link" href="/contact"><span><ArrowRight size={15} /></span> Talk to admissions</a></div><div className="hero-proof academic-proof"><span><BookOpen size={16}/> UPSC CSE</span><span><GraduationCap size={17}/> State PSC</span><span><ClipboardCheck size={16}/> Test practice</span></div></div><div className="hero-art"><div className="hero-image-frame"><img className="hero-image" src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1100&q=85" onError={(event) => { if (!event.currentTarget.src.includes('photo-1523240795612-9a054b0db644')) event.currentTarget.src = 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1100&q=85' }} alt="Teacher guiding students during a classroom lesson" /><div className="photo-caption"><span className="caption-mark"><BookOpen size={22}/></span><span>Learn the concepts.<br />Practise for the exam.</span></div></div><div className="circle-stamp"><span className="stamp-ring">LEARN &nbsp; • &nbsp; PRACTISE &nbsp; • &nbsp; PROGRESS &nbsp; •</span><span className="stamp-center">C.</span></div><div className="hero-note"><span className="note-line" /> Chanakya IAS Academy · Barwani</div></div></div><div className="hero-bottom container"><a href="#courses"><span>EXPLORE PREPARATION</span><ArrowDown size={15} /></a><span>UPSC · PRELIMS · MAINS · STATE PSC</span></div></section>
}

function Intro() {
  return <section className="intro-section" id="about"><div className="container intro-layout"><div className="intro-kicker"><span className="eyebrow">ABOUT THE INSTITUTE</span><div className="intro-mark">LEARN<br/>·<br/>LEAD</div><span className="kicker-bottom">CHANAKYA IAS ACADEMY<br/>BARWANI, MADHYA PRADESH</span></div><div className="intro-copy"><SectionHeading eyebrow="A LOCAL ACADEMY FOR CIVIL SERVICES ASPIRANTS" title={<>Guidance for your<br />public service goal.</>} /><p>Chanakya IAS Academy is a Barwani-based institute preparing students for UPSC Civil Services and State PSC examinations.</p><p>Our programmes bring together classroom learning, subject guidance, exam practice and mentoring to help aspirants prepare with a clear plan.</p><div className="institute-directors"><span><b>Dr. Anuj Kumar</b><small>Director</small></span><span><b>Ashish Mehra</b><small>Founder</small></span></div><a href="/contact" className="under-link">Meet us in Barwani <ArrowRight size={16} /></a></div><div className="intro-image-wrap"><img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=760&q=80" alt="A teacher guiding students through a classroom lesson"/><div className="intro-image-note"><MapPin size={13}/> MAHENDR TAKIJ SQUARE, BARWANI</div></div></div></section>
}

function Courses() {
  return <section className="courses-section" id="courses"><div className="container"><div className="courses-heading"><SectionHeading eyebrow="UPSC & STATE PSC PROGRAMMES" title={<>Choose your exam.<br /><em>Plan your preparation.</em></>} copy="Explore structured courses for Civil Services preparation. Ask admissions about current batches, class schedules and fees."/><a className="under-link all-courses" href="/courses">View all courses <ArrowRight size={16}/></a></div><div className="course-grid">{courses.map((course, i) => <article className="course-card" key={course.title}><a href={`/contact?course=${encodeURIComponent(course.title)}`} className="course-image"><img src={`https://images.unsplash.com/${course.image}?auto=format&fit=crop&w=780&q=80`} alt="Students studying for competitive examinations"/><span className="course-number">0{i + 1}</span><span className="course-arrow"><ArrowUpRight size={19}/></span></a><div className="course-body"><span className="course-tag">{course.tag}</span><h3>{course.title.split('\n').map((line, idx) => <span key={line}>{line}{idx === 0 && <br />}</span>)}</h3><p>{course.detail}</p><div className="course-foot"><span><Clock3 size={15}/> {course.duration}</span><a href={`/contact?course=${encodeURIComponent(course.title)}`} aria-label={`Enquire about ${course.title}`}>Enquire <ArrowRight size={15}/></a></div></div></article>)}</div><div className="course-note"><span className="note-asterisk"><ClipboardCheck size={17}/></span><span>Need help choosing a course?</span><a href="/contact">Speak with our admissions team <ArrowRight size={15}/></a></div></div></section>
}

function ExamsOverview() {
  const items = [
    { code: 'UPSC CSE', title: 'Union Public Service Commission', body: 'Build a preparation plan for Prelims, Mains and the Personality Test.', parts: ['Preliminary Examination', 'Main Examination', 'Personality Test'] },
    { code: 'MPPSC', title: 'Madhya Pradesh State Services', body: 'Prepare for state-level services with General Studies and Madhya Pradesh-focused topics.', parts: ['Prelims preparation', 'Mains answer writing', 'State-specific subjects'] },
  ]
  return <section className="exam-overview-section" id="exams-overview"><div className="container"><div className="section-heading"><span className="eyebrow">EXAMS WE PREPARE FOR</span><h2>Choose your exam.<br/><em>Know your next step.</em></h2><p>Explore the exam stages and preparation options before choosing a programme.</p></div><div className="exam-overview-grid">{items.map((item) => <article className="exam-overview-card" key={item.code}><div className="exam-overview-top"><span>{item.code}</span><GraduationCap size={22}/></div><h3>{item.title}</h3><p>{item.body}</p><ul>{item.parts.map((part) => <li key={part}><span>✓</span>{part}</li>)}</ul><a href="/exams" className="under-link">View exam details <ArrowRight size={15}/></a></article>)}</div></div></section>
}

function FacultyPreview() {
  const people = [{ initials: 'KS', name: 'Dr. Kavita Sharma', subject: 'Polity & Governance', accent: 'navy' }, { initials: 'RV', name: 'Rahul Verma', subject: 'History & Culture', accent: 'saffron' }, { initials: 'MJ', name: 'Meera Joshi', subject: 'Geography & Environment', accent: 'teal' }]
  return <section className="faculty-preview-section" id="teachers-preview"><div className="container"><div className="faculty-preview-heading"><SectionHeading eyebrow="MEET THE TEACHERS" title={<>Learn with subject<br/><em>experts by your side.</em></>} copy="A sample of the faculty profile layout. See subject expertise, teaching experience and mentorship support."/><a className="under-link" href="/teachers">Meet all teachers <ArrowRight size={16}/></a></div><div className="faculty-preview-grid">{people.map((person) => <article className="faculty-preview-card" key={person.name}><div className={`faculty-preview-avatar ${person.accent}`}>{person.initials}</div><div><span className="course-tag">SAMPLE FACULTY</span><h3>{person.name}</h3><p>{person.subject}</p></div><ArrowUpRight size={17}/></article>)}</div><p className="preview-disclaimer">Sample faculty profiles for UI preview.</p></div></section>
}

function Results() {
  const reviews = [
    { initials: 'AS', name: 'Aditi Sharma', course: 'UPSC Foundation · Sample review', text: 'The weekly study plan helped me make time for class notes, revision and practice questions.', tone: 'blue' },
    { initials: 'RK', name: 'Ritesh Kushwaha', course: 'MPPSC Programme · Sample review', text: 'The MP-specific classes and regular tests made my preparation feel more organised.', tone: 'gold' },
    { initials: 'PM', name: 'Pooja Meena', course: 'Mains Answer Writing · Sample review', text: 'Answer writing practice gave me a clear way to structure my points and improve with feedback.', tone: 'green' },
  ]
  return <section className="reviews-section" id="reviews"><div className="container"><div className="reviews-heading"><SectionHeading eyebrow="STUDENT REVIEWS" title={<>Hear from learners<br/><em>on the same path.</em></>} copy="A preview of how student feedback can be shared alongside the programme they attended."/><span className="demo-pill">SAMPLE REVIEWS</span></div><div className="review-grid">{reviews.map((review) => <article className="review-card" key={review.name}><div className="review-stars" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, index) => <Star key={index} size={14} fill="currentColor"/>)}</div><p>“{review.text}”</p><div className="review-person"><span className={`review-avatar ${review.tone}`}>{review.initials}</span><span><b>{review.name}</b><small>{review.course}</small></span></div></article>)}</div><p className="preview-disclaimer">Names and reviews are sample content for the design preview.</p></div></section>
}

function BlogPreview() {
  const posts = [{ category: 'PREPARATION STRATEGY', title: 'How to build a realistic weekly UPSC study plan', date: '12 Nov 2026', read: '6 min read', icon: '01' }, { category: 'MPPSC GUIDE', title: 'Starting your Madhya Pradesh state services preparation', date: '08 Nov 2026', read: '5 min read', icon: '02' }, { category: 'ANSWER WRITING', title: 'A simple structure for stronger Mains answers', date: '02 Nov 2026', read: '4 min read', icon: '03' }]
  return <section className="blog-preview-section" id="blogs"><div className="container"><div className="blog-preview-heading"><SectionHeading eyebrow="FROM THE CHANAKYA STUDY DESK" title={<>Guides for the<br/><em>road ahead.</em></>} copy="Study strategies, exam updates and practical guidance for your preparation."/><a href="/blogs" className="under-link">Visit the blog <ArrowRight size={16}/></a></div><div className="blog-preview-grid">{posts.map((post) => <a href="/blogs" className="blog-preview-card" key={post.title}><div className="blog-cover"><Newspaper size={25}/><span>{post.icon}</span></div><div className="blog-preview-body"><span className="course-tag">{post.category}</span><h3>{post.title}</h3><div><span>{post.date}</span><span>{post.read}</span></div></div></a>)}</div></div></section>
}

function CTA() {
  return <section className="cta-section" id="contact"><div className="cta-sun"/><div className="container cta-inner"><span className="eyebrow">ADMISSIONS · BARWANI</span><h2>Start your preparation<br /><em>with a clear plan.</em></h2><p>Get course details, batch timings and guidance for your target examination.</p><Button href="/contact" variant="light">Contact our admissions team</Button><span className="cta-small">CALL OR WHATSAPP · 78039 98695 / 78282 13659</span></div><div className="cta-side-note">UPSC · MPPSC · YOUR NEXT STEP</div></section>
}

export function Footer() {
  return <footer className="site-footer"><div className="container footer-main"><div className="footer-brand"><a className="brand brand-footer" href="/"><img className="brand-logo footer-logo" src={chanakyaLogo} alt="" /><span className="brand-name"><b>CHANAKYA</b><small>IAS ACADEMY</small></span></a><p>UPSC &amp; State PSC preparation<br/>in Barwani, Madhya Pradesh.</p><span className="footer-verse">सा विद्या या विमुक्तये</span></div><div className="footer-column"><span>EXPLORE</span><a href="/courses">Our courses</a><a href="/#about">About the academy</a><a href="/#reviews">Student reviews</a><a href="/teachers">Our teachers</a><a href="/exams">Exams we prepare for</a><a href="/blogs">Study blog</a></div><div className="footer-column"><span>CONTACT</span><a href="/contact">Mahendr Takij Square, Jaiman Colony</a><a href="/contact">Barwani (MP)</a><a href="tel:+917803998695">78039 98695</a><a href="tel:+917828213659">78282 13659</a><a href="mailto:Chanakyaiasgurul@gmail.com">Chanakyaiasgurul@gmail.com</a></div><div className="footer-newsletter"><span>ACADEMY LEADERSHIP</span><p>Dr. Anuj Kumar · Director<br/>Ashish Mehra · Founder</p><a className="under-link" href="/contact">Contact the academy <ArrowRight size={16}/></a><small>Read our <a href="/privacy-policy">privacy policy</a>.</small></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Chanakya IAS Academy</span><div><a href="/privacy-policy">Privacy policy</a><a href="/terms">Terms &amp; conditions</a><a href="/#home">Back to top ↑</a></div><span>BARWANI · MADHYA PRADESH</span></div></footer>
}

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/'
  const page = path === '/courses' ? <CoursesPage /> : path === '/teachers' ? <TeachersPage /> : path === '/exams' ? <ExamsPage /> : path.startsWith('/blogs') ? <BlogsPage slug={path.split('/')[2]} /> : path === '/contact' ? <ContactPage /> : path === '/privacy-policy' ? <PrivacyPage /> : path === '/terms' ? <TermsPage /> : <><Hero/><Intro/><Courses/><ExamsOverview/><FacultyPreview/><Results/><BlogPreview/><CTA/></>
  return <><Header/><main>{page}</main><Footer/></>
}
