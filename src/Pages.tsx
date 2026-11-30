import {
  ArrowRight, Award, BookOpen, CalendarDays, CheckCircle2, Clock3, Globe, Mail, MapPin, MessageCircle,
  Newspaper, Phone, ShieldCheck, Sparkles,
} from 'lucide-react'
import { CourseExplorer, DeptGrid, EnquiryForm, FAQ, FacultyCard, FeatureGrid, Leaders, OrgChart, PageHero, SectionHeading } from './components'
import { blogArticles, brand, contact, exams, faculty, faqs, included } from './data'

function SampleBanner({ children }: { children: string }) {
  return <div className="sample-banner"><span>Sample content</span><p>{children}</p></div>
}

export function AboutPage() {
  return (
    <>
      <PageHero crumb="About" title={brand.name} description={`${brand.type} — ${brand.promise}. ${brand.taglines[1]}।`} />
      <section className="section">
        <div className="container about-intro">
          <div>
            <SectionHeading eyebrow="Who we are" title={<>A modern, disciplined, <span className="hl">result-oriented</span> institution.</>} />
            <p className="lead">चाणक्य IAS गुरुकुल केवल एक कोचिंग संस्थान नहीं, बल्कि एक आधुनिक, अनुशासित और परिणाम-आधारित Civil Services एवं Competitive Exams संस्थान है।</p>
            <p>We prepare students for Civil Services, Police, Force, Teacher, Higher Education and central government exams in Barwani — with expert faculty, our own study material, a regular test and evaluation system, a library and self-study zone, and personal mentorship for every student.</p>
          </div>
          <div className="tagline-card">
            <Sparkles size={26} />
            <span className="eyebrow">Our taglines</span>
            {brand.taglines.map((t) => <p key={t}>“{t}”</p>)}
            <div className="value-row">{brand.values.map((v) => <span key={v}>{v}</span>)}</div>
          </div>
        </div>
      </section>
      <section className="section bg-soft">
        <div className="container">
          <SectionHeading center eyebrow="संस्थान की विशेषताएँ" title={<>Gurukul <span className="hl">features</span></>} copy="What every student at Chanakya IAS Gurukul gets." />
          <FeatureGrid />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading center eyebrow="संगठनात्मक ढाँचा" title={<>Our <span className="hl">organisation</span></>} copy="A professional structure so that academics, administration, tests and student support each get dedicated attention." />
          <OrgChart />
        </div>
      </section>
      <section className="section bg-soft">
        <div className="container">
          <SectionHeading center eyebrow="प्रमुख विभाग" title={<>Our <span className="hl">departments</span></>} />
          <DeptGrid />
        </div>
      </section>
    </>
  )
}

export function CoursesPage() {
  return (
    <>
      <PageHero crumb="Courses" title="Courses & departments" description="Civil Services, Police, Force, Teacher exams, Higher Education, central exams and Foundation courses — all under one roof." />
      <section className="section">
        <div className="container">
          <div className="included-box">
            <div><Award size={24} /><b>Included in every course</b></div>
            <ul>{included.map((i) => <li key={i}><CheckCircle2 size={16} /> {i}</li>)}</ul>
          </div>
          <CourseExplorer />
          <div className="notice-box"><ShieldCheck size={22} /><p><b>Fees & batch timings:</b> call or WhatsApp {contact.phones[0].label} / {contact.phones[1].label}, or send an enquiry. Free career counselling helps you choose the right course.</p><a className="btn btn-primary btn-sm" href="/contact">Talk to a counsellor</a></div>
        </div>
      </section>
    </>
  )
}

export function TeachersPage() {
  return (
    <>
      <PageHero crumb="Faculty & team" title="Faculty & team" description="विषय विशेषज्ञ एवं सहयोगी आचार्य — separate, experienced faculty for every subject." />
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Faculty" title={<>Our <span className="hl">subject experts</span></>} />
          <div className="faculty-grid">{faculty.map((p) => <FacultyCard key={p.name} person={p} />)}</div>
          <div className="support-grid">
            <div><CalendarDays size={24} /><h3>Regular doubt classes</h3><p>नियमित डाउट क्लास — dedicated time to clear doubts subject by subject.</p></div>
            <div><BookOpen size={24} /><h3>Own study material</h3><p>Notes, handwritten notes, short notes and topic-wise PYQ analysis prepared by our faculty.</p></div>
            <div><ShieldCheck size={24} /><h3>Faculty performance review</h3><p>Teacher attendance, class monitoring and regular performance reviews.</p></div>
          </div>
        </div>
      </section>
      <section className="section bg-soft">
        <div className="container">
          <SectionHeading center eyebrow="संगठनात्मक ढाँचा" title={<>Our <span className="hl">organisation</span></>} />
          <OrgChart />
        </div>
      </section>
    </>
  )
}

export function ExamsPage() {
  return (
    <>
      <PageHero crumb="Exams" title="Exams we prepare for" description="From UPSC and MPPSC to Police, teacher, NET/SET and central government exams. Always check the latest official notification for authoritative details." />
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Civil Services" title={<>Know the <span className="hl">exam stages</span></>} />
          <div className="exam-grid">
            {exams.map((e) => (
              <article className="exam-card" key={e.short}>
                <div className="exam-head"><span className="exam-code">{e.short}</span></div>
                <h3>{e.title}</h3>
                <p>{e.copy}</p>
                <h4>Exam stages</h4>
                <ol className="stage-list">{e.stages.map((s, i) => <li key={s.name}><span>{i + 1}</span><div><b>{s.name}</b><small>{s.note}</small></div></li>)}</ol>
                <a className="link-arrow" href="/courses?dept=civil">Civil Services courses <ArrowRight size={17} /></a>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section bg-soft">
        <div className="container">
          <SectionHeading eyebrow="All departments" title={<>Every exam, <span className="hl">one institute</span></>} />
          <DeptGrid />
          <div className="support-grid two">
            <div><CalendarDays size={24} /><h3>Check the official notification</h3><p>Dates, eligibility, attempts, syllabus and selection stages can change. Confirm all exam-specific rules with the official notification for your exam year.</p></div>
            <div><BookOpen size={24} /><h3>Get a preparation plan</h3><p>लक्ष्य आधारित अध्ययन योजना — our counsellors help you plan around your target exam and current preparation stage.</p></div>
          </div>
        </div>
      </section>
    </>
  )
}

export function BlogsPage({ slug }: { slug?: string }) {
  const article = blogArticles.find((a) => a.slug === slug)
  if (article) {
    const others = blogArticles.filter((a) => a.slug !== article.slug).slice(0, 3)
    return (
      <>
        <PageHero crumb="Study desk" title={article.title} description={article.excerpt} />
        <section className="section">
          <div className="container article-layout">
            <article className="article">
              <div className="article-meta"><span className="chip">{article.category}</span><span>{article.date}</span><span>{article.read}</span></div>
              {article.body.map((p) => <p key={p}>{p}</p>)}
              <div className="article-cta"><h3>Need help planning your preparation?</h3><a className="btn btn-primary" href="/contact">Talk to a counsellor</a></div>
            </article>
            <aside className="article-aside">
              <h4>More from the study desk</h4>
              {others.map((a) => <a key={a.slug} href={`/blogs/${a.slug}`}><small>{a.category}</small><b>{a.title}</b></a>)}
            </aside>
          </div>
        </section>
      </>
    )
  }
  return (
    <>
      <PageHero crumb="Study desk" title="The Chanakya study desk" description="Articles on preparation strategy, MPPSC, answer writing and current affairs revision." />
      <section className="section">
        <div className="container">
          <SampleBanner>Article dates are placeholders — update them when you publish real articles.</SampleBanner>
          <div className="blog-grid two">
            {blogArticles.map((a, i) => (
              <a className="blog-card" href={`/blogs/${a.slug}`} key={a.slug}>
                <div className={`blog-cover tone-${['navy', 'saffron', 'teal', 'plum'][i % 4]}`}><Newspaper size={34} /><span>{a.category}</span></div>
                <div className="blog-body"><small>{a.date} · {a.read}</small><h3>{a.title}</h3><p>{a.excerpt}</p><span className="res-link">Read article <ArrowRight size={15} /></span></div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export function ContactPage() {
  return (
    <>
      <PageHero crumb="Contact" title="Contact & admissions" description="Tell us about your goals and our admissions team will help you choose the right course and batch." />
      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info">
            <SectionHeading eyebrow="Get in touch" title="We're here to help." copy="Ask about courses, batch timings or fees — or visit us for free career counselling." />
            <div className="contact-cards">
              <div className="contact-card"><span><Phone size={20} /></span><div><b>Call us</b>{contact.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`}>{p.label}</a>)}</div></div>
              <div className="contact-card"><span><MessageCircle size={20} /></span><div><b>WhatsApp</b><a href={contact.whatsapp} target="_blank" rel="noreferrer">78039 98695</a><a href="https://wa.me/917828213659" target="_blank" rel="noreferrer">78282 13659</a></div></div>
              <div className="contact-card"><span><Mail size={20} /></span><div><b>Email &amp; web</b><a href={`mailto:${contact.email}`}>{contact.email}</a><a href={`https://${contact.website}`}><Globe size={13} /> {contact.website}</a></div></div>
              <div className="contact-card"><span><MapPin size={20} /></span><div><b>Visit us</b><p>{contact.address}</p><a href={contact.maps} target="_blank" rel="noreferrer">Open in Google Maps</a></div></div>
            </div>
            <div className="hours"><Clock3 size={18} /> <span><b>Help desk:</b> admissions, fees and complaints — हेल्प डेस्क एवं शिकायत निवारण</span></div>
            <Leaders />
          </div>
          <EnquiryForm title="Send an enquiry" />
        </div>
      </section>
      <section className="section bg-soft">
        <div className="container narrow">
          <SectionHeading center eyebrow="FAQs" title="Common questions" />
          <FAQ items={faqs} />
        </div>
      </section>
    </>
  )
}

function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  const privacy = type === 'privacy'
  return <><PageHero crumb={privacy ? 'Privacy policy' : 'Terms & conditions'} title={privacy ? 'Privacy Policy' : 'Terms & Conditions'} description={`${privacy ? 'A draft overview of how the institute may handle enquiry information.' : 'A draft overview of the terms for using this website and enquiring about courses.'} Please confirm these details with the institute before publishing.`} /><section className="section"><article className="container legal-content"><div className="legal-notice"><ShieldCheck size={19}/><p><b>Institute review required.</b> This is a starter draft for the website. Replace it with the institute’s actual practices, legal entity, contact details, fees, refund rules and applicable jurisdiction before publishing.</p></div><p className="legal-updated">Last updated: [Add publication date]</p>{privacy ? <><h2>1. Who we are</h2><p>Chanakya IAS Gurukul (“we”, “us” or “the Institute”) provides information about civil services preparation courses. Our contact location is Mahendra Takij Square, Jaiman Colony, Barwani (MP). Add the Institute’s registered entity name and confirm the privacy contact before publishing this policy.</p><h2>2. Information you provide</h2><p>If you contact us through an enquiry form, we may receive the details you choose to provide, such as your name, phone number, email address, target examination, preferred city and message. The current website form opens your email application; information is sent only if you choose to send that email.</p><h2>3. How information may be used</h2><p>Information provided in an enquiry may be used to respond to your questions, share course and batch information, arrange a requested call back, and maintain records of enquiries. Add any other actual uses here.</p><h2>4. Sharing and retention</h2><p>Describe the service providers and other parties, if any, with whom enquiry information is shared, why it is shared, and how long the information is retained. Do not publish this draft until those practices have been confirmed.</p><h2>5. Cookies and analytics</h2><p>State whether this website uses cookies, analytics, advertising tools or embedded third-party services, and explain how visitors can manage them.</p><h2>6. Your choices</h2><p>Explain how a visitor can request access, correction or deletion of their information, withdraw consent or stop receiving communications. You can reach us at <a href="mailto:Chanakyaiasgurul@gmail.com">Chanakyaiasgurul@gmail.com</a>.</p><h2>7. Children</h2><p>Add the Institute’s policy for enquiries or course registrations from individuals under the age of 18, including any required parent or guardian involvement.</p><h2>8. Changes and contact</h2><p>We may update this policy when our practices change. Confirm the effective date and contact details before this page is made public. Contact: <a href="mailto:Chanakyaiasgurul@gmail.com">Chanakyaiasgurul@gmail.com</a>, or call 78039 98695 / 78282 13659 / 93013 19594.</p></> : <><h2>1. Website information</h2><p>This website provides general information about Chanakya IAS Gurukul and its preparation programmes. Course details, schedules, availability, faculty and delivery modes may vary by centre and batch.</p><h2>2. Enquiries and enrolment</h2><p>Submitting an enquiry does not constitute admission or reserve a seat. Enrolment is subject to the Institute’s confirmed application process, applicable course terms and seat availability.</p><h2>3. Fees, cancellations and refunds</h2><p>Ask the Institute for the current written fee schedule and applicable cancellation, transfer and refund policy before paying. Insert the complete, approved terms here before accepting online payments or enrolments.</p><h2>4. Examination information</h2><p>Exam dates, eligibility, syllabus and selection processes are determined by the relevant public service commission and may change. Refer to the current official notification. The Institute’s website is not an official commission website.</p><h2>5. Website content and availability</h2><p>We aim to keep website information current, but do not guarantee that every item is complete, error-free or continuously available. Course material and original website content may not be copied or redistributed without permission, subject to applicable law.</p><h2>6. External links</h2><p>Links to third-party websites are provided for convenience. The Institute does not control their content or privacy practices.</p><h2>7. Updates and contact</h2><p>These terms may be updated. Add the Institute’s full legal name, registered address, governing law, dispute resolution process and contact details before publication. Contact Chanakya IAS Gurukul at <a href="mailto:Chanakyaiasgurul@gmail.com">Chanakyaiasgurul@gmail.com</a> or call 78039 98695 / 78282 13659 / 93013 19594. Address: Mahendra Takij Square, Jaiman Colony, Barwani (MP).</p></>}</article></section></>
}

export function PrivacyPage() { return <LegalPage type="privacy" /> }
export function TermsPage() { return <LegalPage type="terms" /> }
