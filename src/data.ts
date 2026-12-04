import {
  BookOpenCheck, Building2, ClipboardCheck, GraduationCap, Landmark, Library, Medal, MonitorSmartphone,
  School, Shield, Sprout, Trophy, UserCog, Users, type LucideIcon,
} from 'lucide-react'
import anujPhoto from './assets/faculty/anuj-kumar.jpg'
import ashishPhoto from './assets/faculty/ashish-mehra.jpg'
import urmilaPhoto from './assets/faculty/urmila-rawat.jpg'
import civilBg from './assets/dept/civil.jpg'
import policeBg from './assets/dept/police.jpg'
import forceBg from './assets/dept/force.jpg'
import teacherBg from './assets/dept/teacher.jpg'
import higherBg from './assets/dept/higher.jpg'
import centralBg from './assets/dept/central.jpg'
import foundationBg from './assets/dept/foundation.jpg'
import helpBg from './assets/dept/help.jpg'

export { helpBg }

export const brand = {
  name: 'Chanakya IAS Gurukul',
  short: 'Chanakya',
  sub: 'IAS Gurukul',
  type: 'Civil Service Institute',
  promise: 'A Complete Learning & Career Development Institution',
  values: ['ज्ञान', 'अनुशासन', 'मार्गदर्शन', 'सफलता'],
  taglines: ['सपनों को संकल्प, संकल्प को सफलता', 'शून्य से शिखर तक का सफर', 'जहाँ प्रतिभा को मिलता है सही मार्गदर्शन'],
}

export const contact = {
  phones: [
    { label: '78039 98695', tel: '+917803998695' },
    { label: '78282 13659', tel: '+917828213659' },
    { label: '93013 19594', tel: '+919301319594' },
  ],
  email: 'Chanakyaiasgurul@gmail.com',
  directorEmail: 'anujkumardehariya9700@gmail.com',
  website: 'chanakyaiasgurukul.in',
  address: 'Mahendra Takij Square, Jaiman Colony, Barwani (MP)',
  maps: 'https://maps.google.com/?q=Mahendra+Takij+Square+Jaiman+Colony+Barwani+MP',
  whatsapp: 'https://wa.me/917803998695',
}

export const img = (id: string, w = 800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

/* ---------- Departments (विभाग) & courses ---------- */

export type DeptKey = 'civil' | 'police' | 'force' | 'teacher' | 'higher' | 'central' | 'foundation'

export type Department = { key: DeptKey; name: string; hindi: string; icon: LucideIcon; tone: string; exams: string[]; text: string; photo: string }

export const departments: Department[] = [
  { key: 'civil', name: 'Civil Services', hindi: 'सिविल सेवा', icon: Landmark, tone: 'navy', exams: ['UPSC', 'MPPSC'], text: 'Prelims, Mains and Interview preparation for UPSC and MPPSC.', photo: civilBg },
  { key: 'police', name: 'Police Services', hindi: 'पुलिस सेवा', icon: Shield, tone: 'blue', exams: ['MP SI', 'MP Police'], text: 'Written exam preparation for MP Sub-Inspector and MP Police.', photo: policeBg },
  { key: 'force', name: 'Force', hindi: 'फोर्स', icon: Medal, tone: 'green', exams: ['Agniveer', 'SSC GD'], text: 'Complete written exam preparation for Agniveer and SSC GD.', photo: forceBg },
  { key: 'teacher', name: 'Teacher Education', hindi: 'शिक्षक परीक्षाएं', icon: School, tone: 'saffron', exams: ['Varg-3', 'Varg-2', 'Varg-1'], text: 'MP teacher eligibility & selection exams — primary to higher secondary.', photo: teacherBg },
  { key: 'higher', name: 'Higher Education', hindi: 'उच्च शिक्षा', icon: GraduationCap, tone: 'plum', exams: ['UGC NET / SET', 'Assistant Professor'], text: 'Paper I & subject preparation for NET/SET and Assistant Professor.', photo: higherBg },
  { key: 'central', name: 'All India Competitive Exams', hindi: 'केंद्रीय परीक्षाएं', icon: Building2, tone: 'teal', exams: ['SSC', 'Banking', 'Railway'], text: 'Central government exams — SSC, Banking and Railway recruitment.', photo: centralBg },
  { key: 'foundation', name: 'Foundation', hindi: 'फाउंडेशन', icon: Sprout, tone: 'gold', exams: ['GS Foundation', 'ESB Foundation', 'SSC Foundation'], text: 'Build strong basics before you start exam-level preparation.', photo: foundationBg },
]

export const deptByKey = Object.fromEntries(departments.map((d) => [d.key, d])) as Record<DeptKey, Department>

export type Course = { slug: string; title: string; hindi: string; dept: DeptKey; description: string; highlights: string[]; badge?: string }

export const courses: Course[] = [
  { slug: 'upsc-cse', title: 'UPSC Civil Services', hindi: 'संघ लोक सेवा आयोग', dept: 'civil', badge: 'Flagship', description: 'Integrated preparation for the UPSC Civil Services Examination — Prelims, Mains and Interview.', highlights: ['GS Prelims + Mains coverage', 'Answer writing & mock tests', 'Interview guidance'] },
  { slug: 'mppsc', title: 'MPPSC State Service', hindi: 'राज्य सेवा परीक्षा', dept: 'civil', badge: 'Popular', description: 'Focused preparation for the MPPSC State Service Examination with MP-specific General Studies.', highlights: ['MP GK, history & geography', 'Prelims + Mains practice', 'Interview guidance'] },
  { slug: 'mp-si', title: 'MP SI (Sub-Inspector)', hindi: 'मध्यप्रदेश उप निरीक्षक', dept: 'police', description: 'Written exam preparation for MP Police Sub-Inspector recruitment.', highlights: ['GK, reasoning & maths', 'Subject-wise practice', 'OMR-based mock tests'] },
  { slug: 'mp-police', title: 'MP Police Constable', hindi: 'मध्यप्रदेश पुलिस आरक्षक', dept: 'police', description: 'Complete written exam preparation for MP Police Constable recruitment.', highlights: ['GK, reasoning & maths', 'Previous year papers', 'OMR-based mock tests'] },
  { slug: 'agniveer', title: 'Agniveer', hindi: 'अग्निवीर', dept: 'force', description: 'Written exam preparation for Agniveer recruitment under the Agnipath scheme.', highlights: ['Exam-pattern classes', 'Weekly practice tests', 'Previous year papers'] },
  { slug: 'ssc-gd', title: 'SSC GD Constable', hindi: 'एसएससी जीडी', dept: 'force', description: 'Preparation for the SSC GD Constable computer-based examination.', highlights: ['GK, reasoning, maths & language', 'Online & OMR mock tests', 'Previous year papers'] },
  { slug: 'varg-3', title: 'Varg-3 Primary Teacher', hindi: 'वर्ग-3 प्राथमिक शिक्षक', dept: 'teacher', description: 'Preparation for the MP primary teacher (Varg-3) examination.', highlights: ['Child development & pedagogy', 'Language & subject papers', 'Mock tests'] },
  { slug: 'varg-2', title: 'Varg-2 Middle School Teacher', hindi: 'वर्ग-2 माध्यमिक शिक्षक', dept: 'teacher', description: 'Preparation for the MP middle school teacher (Varg-2) examination.', highlights: ['Child development & pedagogy', 'Subject-wise preparation', 'Mock tests'] },
  { slug: 'varg-1', title: 'Varg-1 Higher Secondary Teacher', hindi: 'वर्ग-1 उच्च माध्यमिक शिक्षक', dept: 'teacher', description: 'Preparation for the MP higher secondary teacher (Varg-1) examination.', highlights: ['Subject-specialist faculty', 'Pedagogy & general papers', 'Mock tests'] },
  { slug: 'ugc-net-set', title: 'UGC NET / SET', hindi: 'यूजीसी नेट / सेट', dept: 'higher', description: 'Paper I (teaching & research aptitude) and subject preparation for NET and SET.', highlights: ['Paper I complete coverage', 'Subject guidance', 'PYQ analysis'] },
  { slug: 'assistant-professor', title: 'Assistant Professor', hindi: 'सहायक प्राध्यापक', dept: 'higher', description: 'Preparation for Assistant Professor recruitment examinations.', highlights: ['Subject-specialist guidance', 'General studies paper', 'Interview guidance'] },
  { slug: 'ssc', title: 'SSC Exams', hindi: 'कर्मचारी चयन आयोग', dept: 'central', description: 'Preparation for SSC examinations with reasoning, quantitative aptitude, English and GK.', highlights: ['Quant & reasoning practice', 'English & GK', 'Online mock tests'] },
  { slug: 'banking', title: 'Banking Exams', hindi: 'बैंकिंग परीक्षाएं', dept: 'central', description: 'Preparation for bank PO and clerk examinations.', highlights: ['Quant, reasoning & English', 'Banking awareness', 'Sectional & full mocks'] },
  { slug: 'railway', title: 'Railway Exams', hindi: 'रेलवे परीक्षाएं', dept: 'central', description: 'Preparation for railway recruitment examinations.', highlights: ['Maths, reasoning & science', 'General awareness', 'Previous year papers'] },
  { slug: 'gs-foundation', title: 'GS Foundation', hindi: 'सामान्य अध्ययन फाउंडेशन', dept: 'foundation', badge: 'Civil Services', description: 'General Studies foundation course for Civil Services aspirants only.', highlights: ['NCERT-level concepts', 'All GS subjects', 'Study planning & mentoring'] },
  { slug: 'esb-foundation', title: 'ESB Foundation', hindi: 'ईएसबी फाउंडेशन', dept: 'foundation', badge: 'All subjects', description: 'Foundation course covering all subjects for MP ESB (Employee Selection Board) examinations.', highlights: ['All subjects covered', 'MP GK focus', 'Regular practice tests'] },
  { slug: 'ssc-foundation', title: 'SSC Foundation', hindi: 'एसएससी फाउंडेशन', dept: 'foundation', badge: 'All subjects', description: 'Foundation course covering all subjects for SSC examinations.', highlights: ['Basics of maths & reasoning', 'English & GK', 'Regular practice tests'] },
]

/* Included in every programme — from the institute feature list */
export const included = ['Weekly Test Series', 'Monthly Grand Test', 'OMR-based exams', 'PYQ papers & analysis', 'Notes & short notes', 'Regular doubt classes', 'Online & offline classes', 'Ranking & progress report']

/* ---------- Features (संस्थान की विशेषताएँ) ---------- */

export type Feature = { title: string; hindi: string; icon: LucideIcon; points: string[] }

export const features: Feature[] = [
  { title: 'Modern Infrastructure', hindi: 'आधुनिक सुविधाएँ', icon: Building2, points: ['स्मार्ट क्लासरूम एवं डिजिटल बोर्ड', 'आरामदायक फर्नीचर एवं उचित लाइटिंग', 'AC एवं CCTV युक्त क्लासरूम', 'अलग-अलग बैच के लिए Separate Classrooms', 'शांत एवं व्यवस्थित अध्ययन वातावरण', 'विद्यार्थियों के लिए स्वच्छ पेयजल एवं वेटिंग एरिया'] },
  { title: 'Expert Faculty Team', hindi: 'विशेषज्ञ शिक्षक', icon: Users, points: ['विषयवार अनुभवी एवं विशेषज्ञ शिक्षक', 'प्रत्येक विषय के लिए अलग फैकल्टी', 'नियमित डाउट क्लास', 'शिक्षक की उपस्थिति एवं क्लास मॉनिटरिंग', 'नियमित Faculty Performance Review'] },
  { title: 'Quality Study Material', hindi: 'गुणवत्तापूर्ण अध्ययन सामग्री', icon: BookOpenCheck, points: ['स्वयं की तैयार की गई स्टडी मैटेरियल', 'Updated Notes एवं Handwritten Notes', 'Topic-wise PYQ Analysis', 'Chapter-wise Practice Questions', 'परीक्षा उपयोगी शॉर्ट नोट्स', 'नियमित करंट अफेयर्स मैटेरियल'] },
  { title: 'Test & Evaluation System', hindi: 'टेस्ट एवं मूल्यांकन', icon: ClipboardCheck, points: ['Weekly Test Series', 'Monthly Grand Test', 'OMR Based Examination', 'Previous Year Question Papers', 'परीक्षा के अनुरूप Mock Test', 'टेस्ट के बाद विस्तृत विश्लेषण', 'विद्यार्थियों की रैंकिंग एवं प्रोग्रेस रिपोर्ट'] },
  { title: 'Library & Self Study Zone', hindi: 'लाइब्रेरी एवं सेल्फ स्टडी', icon: Library, points: ['शांत एवं व्यवस्थित रीडिंग रूम', 'प्रतियोगी परीक्षाओं की मानक पुस्तकें', 'समाचार पत्र एवं मैगजीन', 'निर्धारित सेल्फ स्टडी टाइम', 'Self Study Monitoring'] },
  { title: 'Student Guidance & Mentorship', hindi: 'मार्गदर्शन एवं मेंटरशिप', icon: GraduationCap, points: ['प्रत्येक विद्यार्थी की व्यक्तिगत मॉनिटरिंग', 'कमजोर विद्यार्थियों के लिए अतिरिक्त कक्षाएँ', 'नियमित अभिभावक मीटिंग', 'Career Counselling', 'परीक्षा एवं इंटरव्यू मार्गदर्शन', 'लक्ष्य आधारित अध्ययन योजना'] },
  { title: 'Digital Learning System', hindi: 'डिजिटल लर्निंग', icon: MonitorSmartphone, points: ['ऑनलाइन एवं ऑफलाइन क्लासेस', 'Recorded Lectures', 'डिजिटल स्टडी मैटेरियल', 'WhatsApp/Telegram Study Groups', 'ऑनलाइन टेस्ट एवं रिजल्ट', 'डिजिटल अटेंडेंस सिस्टम'] },
  { title: 'Professional Administration', hindi: 'व्यवस्थित प्रशासन', icon: UserCog, points: ['व्यवस्थित Admission System', 'डिजिटल फीस रिकॉर्ड', 'विद्यार्थी की अटेंडेंस रिपोर्ट', 'बैच एवं टाइम टेबल मैनेजमेंट', 'हेल्प डेस्क एवं शिकायत निवारण', 'अनुशासन एवं संस्थान के नियम'] },
  { title: 'Result & Performance', hindi: 'रिजल्ट एवं परफॉर्मेंस', icon: Trophy, points: ['चयनित विद्यार्थियों का रिकॉर्ड', 'प्रत्येक बैच का रिजल्ट एनालिसिस', 'सफल विद्यार्थियों का सम्मान', 'टॉपर टॉक एवं मोटिवेशनल सेशन', 'कमजोरियों के आधार पर सुधार योजना'] },
]

/* ---------- Faculty & team ---------- */

export type Faculty = { name: string; subject: string; hindi: string; role?: string; initials: string; color: string; photo?: string }

export const faculty: Faculty[] = [
  { name: 'Dr. Anuj Kumar', subject: 'General Studies · History', hindi: 'GS विशेषज्ञ, इतिहास विशेषज्ञ', role: 'Director · Academic Head', initials: 'AK', color: 'navy', photo: anujPhoto },
  { name: 'Mr. Ashish Mehra', subject: 'Mathematics · Sanskrit', hindi: 'संस्कृत आचार्य, गणित विषय विशेषज्ञ', role: 'Founder · Academic Head', initials: 'AM', color: 'saffron', photo: ashishPhoto },
  { name: 'Prof. Urmila Rawat', subject: 'Economics', hindi: 'प्रोफेसर – अर्थशास्त्र विशेषज्ञ', role: 'Administration Head', initials: 'UR', color: 'plum', photo: urmilaPhoto },
  { name: 'Dr. Jaymala Gupta', subject: 'Psychology & Child Development', hindi: 'मनोविज्ञान एवं बाल विकास विशेषज्ञ', initials: 'JG', color: 'teal' },
  { name: 'Dr. Sunil Purohit', subject: 'English Literature', hindi: 'अंग्रेजी साहित्य विशेषज्ञ', initials: 'SP', color: 'blue' },
  { name: 'Mr. Vivek Sarothiya', subject: 'Physics', hindi: 'उच्च शिक्षा शिक्षक – भौतिकशास्त्र विशेषज्ञ', initials: 'VS', color: 'green' },
  { name: 'Mr. Harish Davde', subject: 'Science', hindi: 'विज्ञान', initials: 'HD', color: 'gold' },
  { name: 'Dr. Dinesh Bramhne', subject: 'Professor', hindi: 'प्राध्यापक', initials: 'DB', color: 'navy' },
]

export const orgChart = {
  top: { title: 'Director / Founder', hindi: 'संस्थान का नेतृत्व एवं रणनीतिक प्रबंधन', people: ['Dr. Anuj Kumar — Director', 'Mr. Ashish Mehra — Founder'] },
  heads: [
    { title: 'Academic Head', hindi: 'शैक्षणिक प्रबंधन', people: ['Dr. Anuj Kumar', 'Mr. Ashish Mehra'] },
    { title: 'Administration Head', hindi: 'प्रशासनिक प्रबंधन', people: ['Prof. Urmila Rawat'] },
  ],
  teams: [
    { title: 'Test & Research Team', hindi: 'टेस्ट एवं रिसर्च', people: ['Mr. Shubham Patel', 'Mr. Suresh Sisode'] },
    { title: 'Marketing & Admission', hindi: 'प्रचार एवं प्रवेश', people: [] as string[] },
    { title: 'Student Support', hindi: 'विद्यार्थी सहायता', people: [] as string[] },
    { title: 'Digital Department', hindi: 'डिजिटल शिक्षा', people: [] as string[] },
  ],
  base: { title: 'Faculty & Support Staff', hindi: 'विषय विशेषज्ञ एवं सहयोगी आचार्य' },
}

/* ---------- Other content ---------- */

export const reviews = [
  { initials: 'AS', name: 'Aditi Sharma', course: 'MPPSC', text: 'The weekly tests and detailed analysis showed me exactly which topics to revise next.', tone: 'navy' },
  { initials: 'RK', name: 'Ritesh Kushwaha', course: 'MP SI', text: 'OMR-based mock tests made the real exam feel familiar. The doubt classes helped a lot.', tone: 'saffron' },
  { initials: 'PM', name: 'Pooja Meena', course: 'Varg-3 Teacher', text: 'Child development classes and regular practice tests made my preparation well organised.', tone: 'teal' },
]

export const exams = [
  { short: 'UPSC CSE', title: 'UPSC Civil Services Examination', copy: 'The Union Public Service Commission conducts the Civil Services Examination to recruit for services including IAS, IPS and the Indian Foreign Service. The exam is conducted in three stages.', stages: [{ name: 'Preliminary Examination', note: 'Objective · GS Paper I + CSAT (qualifying)' }, { name: 'Main Examination', note: 'Descriptive · Essay, GS I–IV, Optional' }, { name: 'Personality Test', note: 'Interview by the Commission board' }] },
  { short: 'MPPSC', title: 'MP State Service Examination', copy: 'The Madhya Pradesh Public Service Commission conducts the State Service Examination for state civil services posts. Syllabus, eligibility and stages are set by each notification.', stages: [{ name: 'Preliminary Examination', note: 'Objective · General Studies + Aptitude' }, { name: 'Main Examination', note: 'Descriptive · GS papers incl. MP-specific topics' }, { name: 'Interview', note: 'As per the official notification' }] },
]

export type Article = { slug: string; category: string; title: string; date: string; read: string; excerpt: string; body: string[] }

export const blogArticles: Article[] = [
  { slug: 'weekly-upsc-study-plan', category: 'Preparation Strategy', title: 'How to build a realistic weekly study plan', date: '12 Nov 2026', read: '6 min read', excerpt: 'Balance classroom learning, self-study, revision and tests with a weekly plan you can actually follow.', body: ['A useful study plan starts with your available hours and the topics you need to cover. Begin by mapping the syllabus into manageable weekly goals instead of trying to finish everything at once.', 'Reserve time for revision and practice tests. After each test, review your mistakes and use them to decide what to study next. This keeps your plan connected to your progress.', 'Leave a little flexibility in the week. A realistic plan is one you can return to after a difficult day, not one that depends on every day going perfectly.'] },
  { slug: 'mppsc-preparation-guide', category: 'MPPSC Guide', title: 'Starting your Madhya Pradesh state services preparation', date: '08 Nov 2026', read: '5 min read', excerpt: 'Understand the notification, syllabus and Madhya Pradesh-specific topics before creating your study routine.', body: ['Start with the latest MPPSC notification and syllabus. Note the examination stages, papers and any state-specific requirements for the exam cycle you are targeting.', 'Build your General Studies foundations, then add Madhya Pradesh history, geography, economy and current affairs to your weekly schedule. Use official sources to verify examination details.', 'Regular revision and timed practice help you identify gaps early. Review your mock tests and adjust your plan as you move through the syllabus.'] },
  { slug: 'mains-answer-writing', category: 'Answer Writing', title: 'A simple structure for stronger Mains answers', date: '02 Nov 2026', read: '4 min read', excerpt: 'Practise clear introductions, organised points and relevant conclusions within the time available.', body: ['Read the question carefully and identify its directive, such as discuss, analyse or evaluate. The directive tells you what kind of response the examiner is looking for.', 'Use a short introduction, organise the main points with clear headings or logical paragraphs, and finish with a concise conclusion. Add examples where they support your argument.', 'Practise under timed conditions and review your answers against the question. Consistent feedback helps improve relevance, structure and clarity.'] },
  { slug: 'current-affairs-revision', category: 'Current Affairs', title: 'A practical way to revise current affairs every week', date: '26 Oct 2026', read: '5 min read', excerpt: 'Connect important news to syllabus topics and revisit your notes through short, regular revision sessions.', body: ['Avoid collecting more material than you can revise. Choose a dependable source, make concise notes and connect important topics to the relevant parts of your syllabus.', 'Set aside a weekly review session. Group related developments under themes such as polity, economy, environment and international relations.', 'Use practice questions to check recall. If a topic is difficult to remember, return to the core concept and update your notes with only the most useful details.'] },
]

export const faqs = [
  { q: 'Which exams does Chanakya IAS Gurukul prepare students for?', a: 'Civil Services (UPSC, MPPSC), Police Services (MP SI, MP Police), Force (Agniveer, SSC GD), Teacher exams (Varg-3, Varg-2, Varg-1), Higher Education (UGC NET/SET, Assistant Professor), central exams (SSC, Banking, Railway) and Foundation courses (GS, ESB, SSC).' },
  { q: 'I am a beginner. Which course should I join?', a: 'Beginners usually start with a Foundation course — GS Foundation for Civil Services, or ESB / SSC Foundation for other exams. Our counsellors will suggest the right course after a short career-counselling session.' },
  { q: 'Are classes available online?', a: 'Yes. We run both online and offline classes, with recorded lectures, digital study material and WhatsApp/Telegram study groups.' },
  { q: 'How are tests conducted?', a: 'Every programme includes a Weekly Test Series and a Monthly Grand Test in OMR-based exam format, followed by detailed analysis, ranking and a progress report.' },
  { q: 'How do I know the fees and next batch timings?', a: 'Call or WhatsApp us on 78039 98695 / 78282 13659 / 93013 19594, or send an enquiry through the contact page.' },
  { q: 'Where is the institute located?', a: 'Mahendra Takij Square, Jaiman Colony, Barwani, Madhya Pradesh. You are welcome to visit for free career counselling.' },
]
