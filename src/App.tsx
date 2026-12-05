import './App.css'
import { useEffect, useState, type CSSProperties } from 'react'
import { CheckCircle, IdentificationCard, MapPin } from '@phosphor-icons/react'
import HelixRibbonHero from './components/ui/helix-ribbon-hero'
import SystemDiagram from './components/ui/system-diagram'
import { translate, type Language } from './arabic'

type Project = {
  code: string
  id: string
  name: string
  desc: string
  tags: string[]
  image?: string
  system?: 'OpsPilot' | 'GulfKnowledge' | 'EvalForge' | 'Tender Intelligence'
  href?: string
}

const projects: Project[] = [
  { code:'01', id:'courierhq', name:'CourierHQ', desc:'A courier-focused platform with a live public site.', tags:['Product engineering','Courier operations'], image:'/images/projects/courierhq.png', href:'https://www.courierhq.io/' },
  { code:'02', id:'courierleadgen', name:'CourierLeadGen', desc:'A platform for courier businesses to find prospects, enrich contacts, and manage outreach.', tags:['Lead search','Contact enrichment','Outreach'], image:'/images/projects/courierleadgen.png', href:'https://www.courierleadgen.com/' },
  { code:'03', id:'fund2grow', name:'Fund2Grow', desc:'A funding platform that recommends options using a business profile and credit history.', tags:['Funding','Credit analysis','Recommendations'], image:'/images/projects/fund2grow.png', href:'https://www.fund2grow.ai/' },
  { code:'04', id:'opspilot', name:'OpsPilot', desc:'An incident-response agent designed to connect metrics, logs, traces, and deployment history, with human approval before remediation.', tags:['LangGraph','Prometheus','Loki'], system:'OpsPilot' },
  { code:'05', id:'gulfknowledge', name:'GulfKnowledge', desc:'An Arabic-English retrieval system designed around hybrid search, document permissions, and sentence-level citations.', tags:['RAG','Reranking','Guardrails'], system:'GulfKnowledge' },
  { code:'06', id:'evalforge', name:'EvalForge', desc:'An evaluation workspace for golden datasets, model comparison, tracing, safety, latency, and token-cost analysis.', tags:['LLMOps','Langfuse','Evaluation'], system:'EvalForge' },
  { code:'07', id:'tender-intelligence', name:'Tender Intelligence', desc:'An agentic retrieval workflow for matching tender requirements against company profiles and supporting document review.', tags:['Agentic RAG','Matching','Validation'], system:'Tender Intelligence' },
]

const heroProjects = projects.map(project => ({ title:project.name, href:`#${project.id}`, src:project.image || `/images/projects/${project.id}.svg` }))

const skills=[
  ['Agentic & generative AI','LangGraph, LangChain, CrewAI, AutoGen, MCP, AI agents, multi-agent systems, LLM applications, RAG, prompt engineering, embeddings, vector databases, OpenAI API, Azure OpenAI, Hugging Face, OpenAI Codex, Claude Code'],
  ['Quality, MLOps & data','LLM evaluation, guardrails, Langfuse, LangSmith, token and cost monitoring, model tracing, Azure, Pandas, NumPy, EDA, data preprocessing, regression, time-series forecasting, Tableau, Power BI, Matplotlib, Seaborn'],
  ['Backend & delivery','Python, FastAPI, Flask, REST APIs, SQL, PostgreSQL, MongoDB, Redis, Kafka, Supabase, Pydantic, OAuth 2.0, JWT, microservices, SFTP, Docker, CI/CD, Git, Linux, API testing, unit testing, Apache JMeter, IBM Business Automation Workflow, HTML5, CSS3, JavaScript'],
]

const credentials: { title: string; issuer: string; year?: string; logo: string }[] = [
  { title: 'TCS On the Spot Team Award', issuer: 'Tata Consultancy Services', year: '2025', logo: '/images/certifications/tcs.svg' },
  { title: 'AI Engineer for Developers Associate', issuer: 'DataCamp', year: '2026', logo: '/images/certifications/datacamp.svg' },
  { title: 'Microsoft Certified: Azure Data Fundamentals', issuer: 'Microsoft', year: '2022', logo: '/images/certifications/azure.svg' },
  { title: 'AWS Partner: Generative AI Essentials (Business)', issuer: 'Amazon Web Services', year: '2023', logo: '/images/certifications/aws.svg' },
]
function App(){
  const isContact=window.location.pathname.replace(/\/$/,'')==='/contact'
  const [language,setLanguage]=useState<Language>(()=>{
    const query=new URLSearchParams(window.location.search).get('lang')
    if(query==='ar'||query==='en')return query
    return window.localStorage.getItem('portfolio-language')==='ar'?'ar':'en'
  })
  const t=(value:string)=>translate(value,language)
  const route=(path:string)=>language==='ar'?`${path}${path.includes('?')?'&':'?'}lang=ar`:path
  const toggleLanguage=()=>setLanguage(current=>current==='ar'?'en':'ar')
  useEffect(()=>{
    document.documentElement.lang=language
    document.documentElement.dir=language==='ar'?'rtl':'ltr'
    document.title=language==='ar'?'أيشواريا سينغ | مهندسة ذكاء اصطناعي':'Aishwarya Singh | AI Engineer'
    const description=document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if(description)description.content=language==='ar'?'أيشواريا سينغ، مهندسة ذكاء اصطناعي في دبي. تصفح المشاريع والخبرة والمهارات ووسائل التواصل.':'Aishwarya Singh, AI engineer in Dubai. Explore projects, experience, skills, and contact details.'
    window.localStorage.setItem('portfolio-language',language)
    const url=new URL(window.location.href)
    if(language==='ar')url.searchParams.set('lang','ar')
    else url.searchParams.delete('lang')
    window.history.replaceState(null,'',url)
  },[language])
  const [showBackToTop,setShowBackToTop]=useState(false)
  useEffect(()=>{
    if(isContact)return
    const marker=document.querySelector('.back-to-top-sentinel')
    if(!marker)return
    const observer=new IntersectionObserver(([entry])=>setShowBackToTop(entry.boundingClientRect.top < 0))
    observer.observe(marker)
    return()=>observer.disconnect()
  },[isContact])
  useEffect(()=>{
    if(isContact)return
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return
    const elements=Array.from(document.querySelectorAll<HTMLElement>('#about > .eyebrow, #about > h2, #about > .intro-copy, #work > header, #work .project .visual, #work .project-info, #experience > header, .capabilities > header, .capabilities .skill-cards, .capabilities .certifications, .career-footer__main'))
    const observer=new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(!entry.isIntersecting)return
        entry.target.classList.add('is-revealed')
        observer.unobserve(entry.target)
      })
    },{rootMargin:'0px 0px -10% 0px',threshold:.08})
    elements.forEach(element=>{element.classList.add('scroll-reveal');observer.observe(element)})
    document.documentElement.classList.add('motion-ready')
    return()=>{
      observer.disconnect()
      document.documentElement.classList.remove('motion-ready')
      elements.forEach(element=>element.classList.remove('scroll-reveal','is-revealed'))
    }
  },[isContact])
  useEffect(()=>{
    if(isContact)return
    const section=document.querySelector<HTMLElement>('#experience')
    if(!section||window.matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return
    const timeline=section.querySelector<HTMLElement>('.timeline')
    if(!timeline)return
    const entries=Array.from(timeline.querySelectorAll<HTMLElement>('article'))
    const observer=new IntersectionObserver((observed)=>{
      observed.forEach(entry=>{
        if(!entry.isIntersecting)return
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      })
    },{rootMargin:'0px 0px -16% 0px',threshold:.08})
    section.classList.add('timeline-ready')
    entries.forEach(entry=>observer.observe(entry))
    return()=>{
      observer.disconnect()
      section.classList.remove('timeline-ready')
      entries.forEach(entry=>entry.classList.remove('is-visible'))
    }
  },[isContact])
  if(isContact)return <ContactPage language={language} onLanguageChange={toggleLanguage}/>
  return <><HelixRibbonHero
  greeting={t("Hey, I'm")}
  name={language==='ar'?'أيشواريا':'Aishwarya'}
  portrait="/images/aishwarya-portrait.jpeg"
  portraitAlt={t('Portrait of Aishwarya Singh')}
  projects={heroProjects}
  brand={language==='ar'?'أيشواريا سينغ':'Aishwarya Singh'}
  links={[{label:t('Projects'),href:'#work'},{label:t('Experience'),href:'#experience'},{label:t('About'),href:'#about'}]}
  cta={{label:t('Contact'),href:route('/contact')}}
  resume={{href:'/Aishwarya_Singh_AI_Engineer_Resume.pdf',filename:'Aishwarya_Singh_AI_Engineer_Resume.pdf'}}
  resumeLabel={`${t('Resume')} ↓`}
  resumeAriaLabel={t('Download resume PDF')}
  language={language}
  onLanguageChange={toggleLanguage}
  count=""
  bio={t('Dubai-based AI engineer. Python, enterprise data, retrieval, and agent workflows.')}
  scrollHint=""
  background="#f13a24"
  foreground="#fff8ed"
/><span className="back-to-top-sentinel" aria-hidden="true"/><main>
  <section className="intro" id="about"><p className="eyebrow">{t('AI Engineer')}</p><h2>{t('I turn')} <em>{t('ambiguous AI ideas')}</em> {t('into systems that can be tested, traced, and trusted.')}</h2><div className="intro-copy"><p>{t('With 5+ years across trainee, software engineering, enterprise data, and current applied AI work, I build Python services and design retrieval and agent workflows with evaluation in mind.')}</p><ul className="profile-facts"><li>{t('Immediate joinee')}</li><li><MapPin aria-hidden="true" weight="fill"/>{t('Dubai, UAE')}</li><li><IdentificationCard aria-hidden="true" weight="fill"/><strong>{t('UAE residence visa · NOC available')}</strong></li><li>{t('Open to AI Engineer and Agentic AI Engineer roles')}</li></ul></div></section>
  <section className="work" id="work"><Header a={t('Selected projects')} b={t('Products, agent workflows, retrieval, and evaluation.')}/>{projects.map((x,i)=><article className="project" id={x.id} key={x.name}><div className={`visual v${i % 4} ${x.image ? 'visual--product' : ''}`}>{x.system ? <SystemDiagram system={x.system}/> : <img src={x.image} alt={language==='ar'?`معاينة منتج ${x.name}`:`${x.name} product preview`} loading="lazy"/>}</div><div className="project-info"><small>{x.code} / {t(x.image ? 'PRODUCT' : 'AI ENGINEERING')}</small><h3 dir="ltr">{x.name}</h3><p>{t(x.desc)}</p>{x.href&&<a className="project-link" href={x.href} target="_blank" rel="noopener noreferrer">{t('Visit project')} <span aria-hidden="true">↗</span></a>}<div className="tags">{x.tags.map(tag=><b key={tag}>{t(tag)}</b>)}</div></div></article>)}</section>
  <section className="experience" id="experience"><Header a={t('Experience')} b={t('AI products, enterprise data, and Python services.')}/><div className="timeline"><Job date={t('MAY 2026 — NOW')} role={t('Freelance AI Engineer')} company="Plinth Technologies">{t("Building Fund2Grow, which recommends funding options from a user's credit history and profile. Contributing to CourierHQ, a courier business platform for customers, bookings, deliveries, drivers, and payments. Designing client LLM applications, agentic workflows, RAG systems, API integrations, and business process automation.")}</Job><Job date={t('AUG 2022 — MAY 2025')} role={t('System Engineer')} company={t('Tata Consultancy Services · Kenvue client')}>{t('Designed an automated SQL lineage system that processed thousands of SQL files and generated table and column level lineage. Mapped upstream and downstream dependencies for impact analysis and troubleshooting. Used Python and SQL to prepare medical datasets and Tableau and Power BI to report data quality findings.')}</Job><Job date={t('MAR 2021 — JUL 2022')} role={t('Software Engineer')} company="Nexright">{t('Developed Python microservices for an AI/ML compliance platform. Integrated Fuze, GoToMeeting, Twilio, Talkdesk, RingCentral, and Dialpad through REST APIs and OAuth 2.0. Built backend features with Flask, SFTP, Redis, and Kafka, and contributed to code reviews, debugging, and testing.')}</Job><Job date={t('JAN — MAY 2020')} role={t('Software Engineer Trainee · Internship')} company="Business Intelligence Professionals">{t('Developed foundational skills in SQL, HTML5, CSS3, JavaScript, and web application development.')}</Job></div></section>
  <section className="capabilities"><Header a={t('Capabilities')} b={t('Tools across software engineering and applied AI.')}/><div className="skill-cards">{skills.map((s,i)=><SkillCard key={s[0]} name={s[0]} description={s[1]} index={i} language={language}/>)}</div><div className="certifications"><h3>{t('Certifications & award')}</h3><ul>{credentials.map(item => <li key={item.title}><img src={item.logo} alt="" loading="lazy"/><span className="certifications__copy"><strong>{t(item.title)}</strong><small>{item.issuer}{item.year ? ` · ${item.year}` : ''}</small></span></li>)}</ul><a href="/Aishwarya_Singh_AI_Engineer_Resume.pdf" target="_blank" rel="noopener noreferrer">{t('See full resume')} <span aria-hidden="true">↗</span></a></div></section>
  </main><footer className="career-footer"><div className="career-footer__main"><h2>{t('Ready for my next AI engineering role.')}</h2><p className="career-footer__intro">{t('I bring 5+ years of software engineering and enterprise data experience to building agentic workflows, retrieval systems, and reliable Python services. Open to AI Engineer and Agentic AI Engineer roles in the UAE.')}</p><div className="career-footer__actions"><a className="career-footer__primary" href={route('/contact')}>{t('Discuss a role')} <span aria-hidden="true">↗</span></a><a className="career-footer__secondary" href="#work">{t('Review selected work')} <span aria-hidden="true">↗</span></a></div></div><div className="career-footer__bottom"><span>{language==='ar'?'أيشواريا سينغ':'Aishwarya Singh'}</span><span>© 2026</span></div></footer>{showBackToTop&&<a className="back-to-top" href="#" aria-label={t('Back to top')} title={t('Back to top')}>↑</a>}</>}
function Header({a,b}:{a:string,b:string}){return <header><p className="eyebrow">{a}</p><p>{b}</p></header>}
function Job({date,role,company,children}:{date:string,role:string,company:string,children:string}){return <article><span className="timeline-node" aria-hidden="true"/><time>{date}</time><div className="timeline-content"><h3>{role}</h3><b>{company}</b><p>{children}</p></div></article>}
function SkillCard({name,description,index,language}:{name:string,description:string,index:number,language:Language}){
  const terms=description.split(',').map(term=>term.trim())
  const colors=['#151515','#a9d6c9','#f13a24']
  return <article className="skill-card" style={{'--skill-card-color':colors[index]} as CSSProperties}>
    <div className="skill-card__headline"><SkillIcon term={terms[0]}/><h3>{translate(name,language)}</h3></div>
    <p className="skill-card__summary">{translate(['Agents, retrieval, and model interfaces.','Evaluation, observability, and data analysis.','Services, integrations, tools, and deployment.'][index],language)}</p>
    <div className="skill-card__skills">{terms.map(term=><span className="skill-card__skill" key={term} dir="ltr"><SkillIcon term={term}/>{term}</span>)}</div>
  </article>
}
function SkillIcon({term}:{term:string}){
  const slug=term.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
  return <img className="skill-icon" src={`/images/skill-icons/${slug}.svg`} alt="" loading="lazy"/>
}
export default App


function ContactPage({language,onLanguageChange}:{language:Language,onLanguageChange:()=>void}){
  const t=(value:string)=>translate(value,language)
  const home=language==='ar'?'/?lang=ar':'/'
  return <main className="contact-page"><nav className="contact-nav"><a href={home}>{language==='ar'?'أيشواريا سينغ':'AISHWARYA SINGH'}</a><div className="contact-nav__actions"><button type="button" className="language-switch" onClick={onLanguageChange} lang={language==='ar'?'en':'ar'} aria-label={language==='ar'?'Switch to English':'التبديل إلى العربية'}>{language==='ar'?'EN':'العربية'}</button><a href={home}>{t('BACK TO PORTFOLIO')} ↗</a></div></nav><div className="contact-page__content"><div className="contact-page__status"><span><CheckCircle aria-hidden="true" weight="fill"/>{t('Immediate joinee')}</span><span><IdentificationCard aria-hidden="true" weight="fill"/>{t('UAE residence visa · NOC available')}</span><span><MapPin aria-hidden="true" weight="fill"/>{t('Dubai, UAE')}</span></div><div className="contact-page__intro"><p>{t('CONTACT')}</p><h1>{t('Let’s connect.')}</h1><p>{t('For AI Engineer and Agentic AI Engineer roles in the UAE, reach me through any of the channels below.')}</p></div><div className="contact-links"><a href="mailto:aishwaryasingh16k@gmail.com"><span><img src="/images/contact/gmail.svg" alt=""/>{t('Email')}</span><strong dir="ltr">aishwaryasingh16k@gmail.com</strong><b aria-hidden="true">↗</b></a><a href="tel:+971543334174"><span><img src="/images/contact/phone.svg" alt=""/>{t('Phone')}</span><strong dir="ltr">+971 54 333 4174</strong><b aria-hidden="true">↗</b></a><a href="https://www.linkedin.com/in/aishwarya-singh12/" target="_blank" rel="noopener noreferrer"><span><img src="/images/contact/linkedin.svg" alt=""/>LinkedIn</span><strong>{t('View profile')}</strong><b aria-hidden="true">↗</b></a><a href="/Aishwarya_Singh_AI_Engineer_Resume.pdf" download="Aishwarya_Singh_AI_Engineer_Resume.pdf"><span><img src="/images/contact/pdf.svg" alt=""/>{t('Resume')}</span><strong>{t('Download PDF')}</strong><b aria-hidden="true">↓</b></a></div></div></main>
}
