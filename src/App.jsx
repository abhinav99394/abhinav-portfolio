import { useEffect, useState } from 'react'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Award,
  Mail,
} from 'lucide-react'
import profileImage from './assets/abhinav-profile.png'
import { ExpertiseCard, Footer, Header, SectionHeading, SkillGroup } from './components/PortfolioComponents.jsx'
import { ServQlyProjectCard, ServQlyProjectPage } from './components/projects/ServQlyProject.jsx'
import { TaashHisabProjectCard, TaashHisabProjectPage } from './components/projects/TaashHisabProject.jsx'
import { expertise, skillGroups } from './data/portfolio.js'
import './App.css'

const certifications = ['Web Development', 'SEO Executive']
const academicSubjects = [
  {
    title: 'Artificial Intelligence',
    description: 'Studied intelligent systems, knowledge representation and approaches to solving complex problems.',
  },
  {
    title: 'Machine Learning',
    description: 'Explored supervised and unsupervised learning, model training and evaluation.',
  },
  {
    title: 'Python Programming',
    description: 'Built programming foundations with Python, data handling and practical problem-solving.',
  },
  {
    title: 'Data Science & Analysis',
    description: 'Studied data preparation, exploratory analysis and methods for finding useful insights.',
  },
  {
    title: 'Database Management',
    description: 'Learned relational data modeling, SQL, normalization and database operations.',
  },
  {
    title: 'Web Technologies',
    description: 'Studied core web technologies for building structured, interactive applications.',
  },
  {
    title: 'Data Structures & Algorithms',
    description: 'Learned common data structures and algorithms, with attention to efficiency and complexity.',
  },
  {
    title: 'Software Engineering',
    description: 'Studied requirements, software design, testing and dependable development practices.',
  },
]

function readSavedTheme() {
  try {
    const savedTheme = window.localStorage.getItem('ak-portfolio-theme')
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
  } catch {
    // Theme still works for this visit when storage is unavailable.
  }
  return 'dark'
}

function App() {
  const [theme, setTheme] = useState(readSavedTheme)
  const [servqlyPageOpen, setServqlyPageOpen] = useState(() => window.location.hash === '#/projects/servqly')
  const [taashHisabPageOpen, setTaashHisabPageOpen] = useState(() => window.location.hash === '#/projects/taash-hisab')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    const themeColor = document.querySelector('meta[name="theme-color"]')
    if (themeColor) themeColor.setAttribute('content', theme === 'light' ? '#f5f3ef' : '#0c0d0e')

    try {
      window.localStorage.setItem('ak-portfolio-theme', theme)
    } catch {
      // Keep the selected theme in memory if storage is unavailable.
    }
  }, [theme])

  useEffect(() => {
    function syncProjectRoute() {
      setServqlyPageOpen(window.location.hash === '#/projects/servqly')
      setTaashHisabPageOpen(window.location.hash === '#/projects/taash-hisab')
    }

    window.addEventListener('hashchange', syncProjectRoute)
    return () => window.removeEventListener('hashchange', syncProjectRoute)
  }, [])

  useEffect(() => {
    if (taashHisabPageOpen) {
      document.title = 'Taash Hisab — Abhinav Kumar'
    } else if (servqlyPageOpen) {
      document.title = 'ServQly — Abhinav Kumar'
    } else {
      document.title = 'Abhinav Kumar | Software Developer'
    }
  }, [servqlyPageOpen, taashHisabPageOpen])

  useEffect(() => {
    if (servqlyPageOpen || taashHisabPageOpen) {
      window.scrollTo(0, 0)
      return
    }

    const anchorId = window.location.hash.slice(1)
    if (anchorId && !anchorId.startsWith('/')) {
      window.requestAnimationFrame(() => document.getElementById(anchorId)?.scrollIntoView())
    }
  }, [servqlyPageOpen, taashHisabPageOpen])

  const onToggleTheme = () => setTheme((current) => current === 'light' ? 'dark' : 'light')

  if (servqlyPageOpen) {
    return (
      <div className="portfolio-shell">
        <a
          className="skip-link"
          href="#project-content"
          onClick={(event) => {
            event.preventDefault()
            document.getElementById('project-content')?.focus()
          }}
        >
          Skip to content
        </a>
        <Header theme={theme} onToggleTheme={onToggleTheme} homePath="/" />
        <ServQlyProjectPage />
        <Footer homePath="/" />
      </div>
    )
  }

  if (taashHisabPageOpen) {
    return (
      <div className="portfolio-shell">
        <a
          className="skip-link"
          href="#project-content"
          onClick={(event) => {
            event.preventDefault()
            document.getElementById('project-content')?.focus()
          }}
        >
          Skip to content
        </a>
        <Header theme={theme} onToggleTheme={onToggleTheme} homePath="/" />
        <TaashHisabProjectPage />
        <Footer homePath="/" />
      </div>
    )
  }

  return (
    <div className="portfolio-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header
        theme={theme}
        onToggleTheme={onToggleTheme}
      />

      <main id="main-content">
        <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
          <div className="hero__copy">
            <h1 id="hero-title">Abhinav Kumar</h1>
            <p className="hero__role">Software Developer</p>
            <p className="hero__intro">
              I’m a software developer and MCA graduate specializing in Artificial Intelligence. I’m interested in building clear, practical software that solves real problems.
            </p>
            <div className="hero__actions">
              <a className="button button--primary" href="#projects">Explore the project <ArrowRight size={16} aria-hidden="true" /></a>
              <a className="button button--quiet" href="#about">A little about me <ArrowDownRight size={16} aria-hidden="true" /></a>
            </div>
            <div className="hero__study">
              <h2 className="hero__study-title">What I studied</h2>
              <div className="hero__study-program">
                <p className="hero__study-degree">MCA (Master of Computer Applications)</p>
                <p className="hero__study-specialization">Specialization in Artificial Intelligence</p>
                <p className="hero__study-institution">
                  Vivekananda Global University, Jaipur <span aria-hidden="true">·</span> 2024–2026
                </p>
              </div>
              <ul className="hero__studies">
                {academicSubjects.map(({ title, description }) => (
                  <li key={title}>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero__profile">
              <img className="hero__photo" src={profileImage} alt="Portrait of Abhinav Kumar" fetchPriority="high" />
            </div>
            <aside className="education-panel hero__education" aria-label="MCA education">
              <span className="education-panel__index">EDUCATION</span>
              <span className="education-panel__mark">MCA Graduate</span>
              <h2>Artificial Intelligence</h2>
              <p>Vivekananda Global University, Jaipur</p>
              <span className="education-panel__duration">2024–2026</span>
            </aside>
          </div>
        </section>

        <section className="about section-wrap section-pad" id="about">
          <SectionHeading
            number="01"
            eyebrow="About"
            title={<>Curious by nature.<br /><em>Practical by design.</em></>}
          />
          <div className="about__layout">
            <div className="about__copy">
              <p className="about__lead">
                I’m Abhinav Kumar. I’m interested in the point where a real-world problem becomes a clear, useful software experience.
              </p>
              <p>
                I hold an MCA in Artificial Intelligence and am building my path in software development. I enjoy breaking a problem into understandable steps, then shaping those steps into something people can use. My earlier work in SEO and digital marketing added a useful perspective on research, communication and how people find services online.
              </p>
            </div>
          </div>
        </section>

        <section className="expertise section-wrap section-pad" id="expertise">
          <SectionHeading
            number="02"
            eyebrow="Areas of focus"
            title={<>Different disciplines.<br /><em>One practical mindset.</em></>}
            description="A mix of development foundations and digital experience that informs the way I approach problems."
          />
          <div className="expertise-grid">
            {expertise.map((item) => <ExpertiseCard item={item} key={item.number} />)}
          </div>
        </section>

        <section className="experience section-wrap section-pad" id="experience">
          <SectionHeading
            number="03"
            eyebrow="Experience"
            title={<>Work shaped by<br /><em>people and problems.</em></>}
          />
          <div className="experience-list">
            <article className="experience-entry">
              <div className="experience-entry__meta">
                <span className="experience-entry__number">01</span>
                <div className="experience-entry__timeline">
                  <span>July 2025 – August 2025</span>
                  <span className="experience-entry__duration">2 Months</span>
                </div>
              </div>
              <div className="experience-entry__main">
                <div className="experience-entry__heading">
                  <div>
                    <h3>Web Developer</h3>
                    <p className="experience-entry__company">AVNV Infotech</p>
                  </div>
                </div>
                <p className="experience-entry__description">
                  Worked on website development using WordPress, gaining practical experience in building and customizing websites.
                </p>
                <ul className="experience-entry__tasks" aria-label="Responsibilities">
                  <li>Developed and customized website pages using WordPress.</li>
                  <li>Worked with WordPress themes and plugins.</li>
                  <li>Created and managed website content and page layouts.</li>
                  <li>Worked on responsive website design and page presentation.</li>
                </ul>
              </div>
            </article>
            <article className="experience-entry">
              <div className="experience-entry__meta">
                <span className="experience-entry__number">02</span>
                <div className="experience-entry__timeline">
                  <span>February 2026 – August 2026</span>
                  <span className="experience-entry__duration">6 Months</span>
                </div>
              </div>
              <div className="experience-entry__main">
                <div className="experience-entry__heading">
                  <div>
                    <h3>SEO Executive</h3>
                    <p className="experience-entry__company">MetaBlock Technologies LLP</p>
                  </div>
                </div>
                <p className="experience-entry__description">
                  Coordinated SEO work and supported day-to-day optimization, with a focus on improving how websites are structured, understood and found.
                </p>
                <ul className="experience-entry__tasks" aria-label="Responsibilities">
                  <li>Keyword research and SEO activities.</li>
                  <li>On-page and technical SEO optimisation.</li>
                  <li>Content optimisation and backlink building.</li>
                  <li>Website performance monitoring.</li>
                  <li>SEO team coordination.</li>
                </ul>
              </div>
            </article>
            <article className="experience-entry">
              <div className="experience-entry__meta">
                <span className="experience-entry__number">03</span>
                <div className="experience-entry__timeline">
                  <span>August 2026 – October 2026</span>
                  <span className="experience-entry__duration">2 Months</span>
                </div>
              </div>
              <div className="experience-entry__main">
                <div className="experience-entry__heading">
                  <div>
                    <h3>Content Writer</h3>
                    <p className="experience-entry__company">MetaBlock Technologies LLP</p>
                  </div>
                </div>
                <p className="experience-entry__description">
                  Wrote SEO-friendly articles, blog posts and website content, with topic research, keyword use and content formatting.
                </p>
                <ul className="experience-entry__tasks" aria-label="Responsibilities">
                  <li>Wrote SEO-friendly articles and blog content.</li>
                  <li>Created and optimised website content.</li>
                  <li>Researched topics and incorporated relevant keywords.</li>
                  <li>Worked on blog submissions and content formatting.</li>
                  <li>Improved content readability and SEO relevance.</li>
                </ul>
              </div>
            </article>
          </div>
        </section>

        <section className="skills section-wrap section-pad" id="skills">
          <SectionHeading
            number="04"
            eyebrow="Skills"
            title={<>Tools for turning<br /><em>ideas into work.</em></>}
            description="A practical mix of web, mobile, data and digital marketing skills shaped by MCA studies and project work."
          />
          <div className="skills__groups">
            {skillGroups.map((group, index) => <SkillGroup group={group} index={index} key={group.title} />)}
          </div>
        </section>

        <section className="projects section-pad" id="projects">
          <div className="section-wrap">
            <SectionHeading
              number="05"
              eyebrow="Selected projects"
              title={<>Useful connections,<br /><em>made simpler.</em></>}
              description="Applications designed around practical service needs for customers and local workers."
            />
            <ServQlyProjectCard />
            <TaashHisabProjectCard />
          </div>
        </section>

        <section className="certifications section-wrap section-pad" id="certifications">
          <SectionHeading
            number="07"
            eyebrow="Certifications"
            title={<>Learning, put<br /><em>into practice.</em></>}
          />
          <div className="certification-list">
            {certifications.map((certification, index) => (
              <article className="certification-item" key={certification}>
                <span className="certification-item__number">0{index + 1}</span>
                <h3>{certification}</h3>
                <Award size={19} strokeWidth={1.6} aria-hidden="true" />
              </article>
            ))}
          </div>
        </section>

        <section className="contact section-wrap" id="contact">
          <div className="contact__content">
            <span className="contact__eyebrow">Contact / 08</span>
            <h2>Have a problem<br />worth <em>solving?</em></h2>
            <p>For conversations about software, digital work or a practical idea you’re exploring.</p>
            <div className="contact__links">
              <a className="button button--primary" href="mailto:abhinavkumarvgu@gmail.com">
                <Mail size={16} aria-hidden="true" /> Email <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="contact__graphic" aria-hidden="true"><span>LET’S</span><i>+</i><span>CONNECT</span></div>
          <span className="contact__index">AK / 2026</span>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default App
