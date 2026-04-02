import { useEffect, useState } from 'react'
import './App.css'

const experience = [
  {
    company: 'BNM Info Solution',
    title: 'Frontend Developer',
    location: 'Bengaluru, Karnataka',
    period: 'Jan 2025 – Jan 2026',
    bullets: [
      'Built advanced data visualization dashboards using ag-Grid React and React-ECharts, improving data analysis efficiency by 20%. Optimized large-scale data rendering for ag-Grid with virtualization, lazy loading, and pagination, enabling smooth handling of 100K+ records.',
      'Refactored and modularized core codebase, reducing final document size by 15%, resulting in faster load times and improved maintainability.',
      'Developed frontend features for a club management web app using React and TypeScript, enabling users to manage events seamlessly, and built complex forms with validation and error handling, reducing form submission errors by 30%. Optimized client-server communication to improve performance and user satisfaction.',
    ],
  },
  {
    company: 'Ritih Solutions Private Limited',
    title: 'Junior Software Trainee',
    location: 'Bengaluru, Karnataka',
    period: 'Aug 2024 – Dec 2024',
    bullets: [
      'Designed and launched responsive websites with HTML, CSS, JavaScript, and React, improving UI/UX through features such as login pages, company sites and landing pages.',
      'Contributed as a frontend developer, working on CSS, JavaScript, and ReactJS to create extensions and improve user engagement and functionality.',
    ],
  },
  {
    company: 'Varcons Technologies',
    title: 'Data Analyst',
    location: 'Bengaluru, Karnataka',
    period: 'Aug 2023 – Apr 2024',
    bullets: [
      'Integrated interactive UI elements, including hover effects and animations, to create a more engaging and intuitive user interface, leading to a 20% increase in user interaction.',
      'Designed a user-friendly onboarding process with guided tours and tooltips, improving user retention rates by 15%.',
      'Enhanced social media integration by adding sharing buttons, enabling users to share content easily, resulting in a 22% increase in organic referrals.',
    ],
  },
]

const projects = [
  {
    name: 'Jewelry 360 AI',
    stack: 'Supabase, React.js, Node.js, REST API',
    date: 'December 2023',
    bullets: [
      'Implemented inventory management with auto stock updates, low-stock alerts, and product categorization.',
      'Implemented advanced functionalities like voice-to-text input, date/time-based note retrieval, note locking, sharing tasks via web-based APIs, search functionality, and theme customization.',
      'Integrated OAuth 2.0 for secure Google and Microsoft logins and deployed the application for public access.',
    ],
  },
  {
    name: 'Advance Task Management',
    stack: 'HTML, CSS, React.js, JavaScript, REST API',
    date: 'January 2024',
    bullets: [
      'Developed a feature-rich to-do list application, offering CRUD operations, task pinning, and local storage for offline data retention.',
      'Implemented advanced functionalities like voice-to-text input, date/time-based note retrieval, note locking, sharing tasks via web-based APIs, search functionality, and theme customization.',
      'Integrated OAuth 2.0 for secure Google and Microsoft logins and deployed the application for public access.',
    ],
  },
]

const skills = [
  'HTML',
  'CSS',
  'Tailwind',
  'Data Structures',
  'JavaScript',
  'TypeScript',
  'React',
  'Node.js',
  'MySQL',
  'MongoDB',
  'Java',
  'C++',
  'Python',
  'REST API',
  'Git',
  'Figma',
]

const WHATSAPP_NEAR_BOTTOM_PX = 200

function App() {
  const [whatsappFabVisible, setWhatsappFabVisible] = useState(false)

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement
      const scrollTop = window.scrollY ?? doc.scrollTop
      const viewport = window.innerHeight
      const scrollHeight = doc.scrollHeight
      const canScroll = scrollHeight > viewport + 32
      const nearBottom =
        scrollTop + viewport >= scrollHeight - WHATSAPP_NEAR_BOTTOM_PX
      setWhatsappFabVisible(canScroll && nearBottom)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className="page">
      <a href="#main" className="skip">
        Skip to content
      </a>
      <div className="bg-grid" aria-hidden />
      <header className="nav">
        <div className="nav-inner">
          <a className="nav-brand" href="#top">
            Shivam Kumar
          </a>
          <nav aria-label="Page sections">
            <ul className="nav-links">
              <li>
                <a href="#experience">Experience</a>
              </li>
              <li>
                <a href="#education">Education</a>
              </li>
              <li>
                <a href="#skills">Skills</a>
              </li>
              <li>
                <a href="#projects">Projects</a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="main" className="main">
        <div id="top" className="hero">
          <div className="avatar">
            <img
              src="/avatar.png"
              alt="Shivam Kumar – Frontend Developer based in Bengaluru"
              width={96}
              height={96}
              decoding="async"
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <div className="hero-text">
            <h1>Shivam Kumar</h1>
            <p className="tagline">
              Frontend developer building dashboards, web apps, and polished
              user experiences with React and TypeScript.
            </p>
            <div className="contact-row">
              <a className="contact-pill" href="tel:+917717786923">
                +91 77177 86923
              </a>
              <a
                className="contact-pill"
                href="mailto:shivam7635078894@gmail.com"
              >
                shivam7635078894@gmail.com
              </a>
              <a
                className="contact-pill"
                href="https://www.linkedin.com/in/shivam-kumar-a971161b7/"
                target="_blank"
                rel="noreferrer noopener me"
                aria-label="Shivam Kumar on LinkedIn"
              >
                LinkedIn
              </a>
              <a
                className="contact-pill"
                href="https://github.com/SHIV77JHA"
                target="_blank"
                rel="noreferrer noopener me"
                aria-label="Shivam Kumar on GitHub"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>

        <section id="experience" className="section" aria-labelledby="exp-heading">
          <h2 id="exp-heading" className="section-title">
            Professional experience
          </h2>
          {experience.map((job) => (
            <article key={job.company} className="job">
              <div className="job-header">
                <div>
                  <h3 className="job-title">{job.title}</h3>
                  <p className="job-company">{job.company}</p>
                </div>
                <p className="job-meta">
                  {job.period}
                  <br />
                  {job.location}
                </p>
              </div>
              <ul>
                {job.bullets.map((b, i) => (
                  <li key={`${job.company}-${i}`}>{b}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section id="education" className="section" aria-labelledby="edu-heading">
          <h2 id="edu-heading" className="section-title">
            Education
          </h2>
          <div className="edu-item">
            <h3>Sir M. Visvesvaraya Institute Of Technology</h3>
            <p className="edu-detail">
              B.E., Electronics and Communication Engineering · Bengaluru,
              Karnataka
            </p>
            <p className="edu-detail">Apr 2020 – July 2024</p>
          </div>
        </section>

        <section id="skills" className="section" aria-labelledby="skills-heading">
          <h2 id="skills-heading" className="section-title">
            Skills
          </h2>
          <div className="skills-wrap">
            {skills.map((s) => (
              <span key={s} className="skill">
                {s}
              </span>
            ))}
          </div>
        </section>

        <section id="projects" className="section" aria-labelledby="proj-heading">
          <h2 id="proj-heading" className="section-title">
            Projects
          </h2>
          {projects.map((p) => (
            <article key={p.name} className="project-card">
              <h3>{p.name}</h3>
              <p className="project-meta">
                {p.stack} · {p.date}
              </p>
              <ul>
                {p.bullets.map((b, i) => (
                  <li key={`${p.name}-${i}`}>{b}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <footer className="footer">
          <p>© {new Date().getFullYear()} Shivam Kumar. Built with Vite & React.</p>
        </footer>
      </main>

      <a
        className={`whatsapp-fab${whatsappFabVisible ? ' whatsapp-fab--visible' : ''}`}
        href="https://wa.me/917717786923"
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Chat on WhatsApp"
        aria-hidden={!whatsappFabVisible}
        tabIndex={whatsappFabVisible ? 0 : -1}
      >
        <svg
          className="whatsapp-fab-icon"
          viewBox="0 0 24 24"
          role="img"
          aria-hidden
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="currentColor"
            d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
          />
        </svg>
      </a>
    </div>
  )
}

export default App
