import { ArrowLeft, ArrowRight, ArrowUpRight, BriefcaseBusiness, Languages, MessageCircle, Star, UserRound } from 'lucide-react'
import { servqlyProject } from '../../data/servqly.js'
import { SectionHeading } from '../PortfolioComponents.jsx'

export function ServQlyProjectCard() {
  return (
    <article className="servqly-card">
      <div className="servqly-card__art" aria-hidden="true">
        <span className="servqly-card__art-label">ANDROID APPLICATION</span>
        <span className="servqly-card__wordmark">Serv<span>Qly</span></span>
        <div className="servqly-card__flow">
          <span><UserRound size={15} /> Customer</span>
          <ArrowRight size={15} />
          <span><BriefcaseBusiness size={15} /> Local worker</span>
        </div>
        <span className="servqly-card__art-note">REQUEST / CONNECT / COMPLETE</span>
      </div>
      <div className="servqly-card__content">
        <div className="servqly-card__eyebrow">
          <span className="project-card__dot" />
          FLUTTER / DART / FIREBASE
        </div>
        <h3>ServQly</h3>
        <p>{servqlyProject.summary}</p>
        <ul className="servqly-card__highlights" aria-label="ServQly highlights">
          <li>Customer and worker flows</li>
          <li>Booking and messaging</li>
          <li>English and Hindi</li>
        </ul>
        <a className="button button--quiet servqly-card__link" href="#/projects/servqly">
          Explore project <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </article>
  )
}

function FeatureList({ items, label }) {
  return (
    <ul className="servqly-detail__list" aria-label={label}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function ServQlyOverviewArt() {
  return (
    <div className="servqly-overview-art" aria-label="Customer request and worker response flow">
      <span className="servqly-overview-art__label">A SERVICE REQUEST, FROM START TO FINISH</span>
      <div className="servqly-overview-art__flow">
        <div className="servqly-overview-art__node">
          <UserRound size={20} aria-hidden="true" />
          <span>Customer</span>
          <small>Choose a service</small>
        </div>
        <span className="servqly-overview-art__connector" aria-hidden="true"><ArrowRight size={18} /></span>
        <div className="servqly-overview-art__node servqly-overview-art__node--accent">
          <MessageCircle size={20} aria-hidden="true" />
          <span>Booking</span>
          <small>Request and updates</small>
        </div>
        <span className="servqly-overview-art__connector" aria-hidden="true"><ArrowRight size={18} /></span>
        <div className="servqly-overview-art__node">
          <BriefcaseBusiness size={20} aria-hidden="true" />
          <span>Worker</span>
          <small>Respond and complete</small>
        </div>
      </div>
      <div className="servqly-overview-art__capabilities">
        <span><Languages size={15} aria-hidden="true" /> English + Hindi</span>
        <span><MessageCircle size={15} aria-hidden="true" /> In-app messaging</span>
        <span><Star size={15} aria-hidden="true" /> Ratings + reviews</span>
      </div>
    </div>
  )
}

export function ServQlyProjectPage() {
  return (
    <main className="servqly-detail section-wrap" id="project-content" tabIndex="-1">
      <a className="servqly-detail__back" href="/#projects">
        <ArrowLeft size={16} aria-hidden="true" /> Back to projects
      </a>
      <section className="servqly-detail__hero" aria-labelledby="servqly-title">
        <div className="servqly-detail__hero-copy">
          <span className="servqly-detail__eyebrow">ANDROID APPLICATION / PROJECT</span>
          <h1 id="servqly-title">Serv<span>Qly</span></h1>
          <p className="servqly-detail__type">{servqlyProject.type}</p>
          <p className="servqly-detail__summary">{servqlyProject.summary}</p>
        </div>
        <ServQlyOverviewArt />
      </section>

      <section className="servqly-detail__section servqly-detail__overview">
        <SectionHeading
          number="01"
          eyebrow="Overview"
          title={<>Local help,<br /><em>made easier to book.</em></>}
          headingId="servqly-overview"
        />
        <div className="servqly-detail__body">
          <p>{servqlyProject.overview}</p>
          <div className="servqly-detail__additional">
            <h3>More of the experience</h3>
            <FeatureList items={servqlyProject.additionalFeatures} label="Additional ServQly features" />
          </div>
        </div>
      </section>

      <div className="servqly-detail__feature-grid">
        <section className="servqly-detail__section servqly-detail__feature-panel">
          <SectionHeading
            number="02"
            eyebrow="Customer features"
            title={<>Find a worker.<br /><em>Request a service.</em></>}
            headingId="servqly-customer-features"
          />
          <FeatureList items={servqlyProject.customerFeatures} label="Customer features" />
        </section>

        <section className="servqly-detail__section servqly-detail__feature-panel">
          <SectionHeading
            number="03"
            eyebrow="Worker features"
            title={<>Receive requests.<br /><em>Manage each booking.</em></>}
            headingId="servqly-worker-features"
          />
          <FeatureList items={servqlyProject.workerFeatures} label="Worker features" />
        </section>
      </div>

      <section className="servqly-detail__section">
        <SectionHeading
          number="04"
          eyebrow="Development highlights"
          title={<>Connected workflows,<br /><em>from request to review.</em></>}
          headingId="servqly-development-highlights"
        />
        <FeatureList items={servqlyProject.developmentHighlights} label="ServQly development highlights" />
      </section>

      <section className="servqly-detail__section servqly-detail__technology">
        <SectionHeading
          number="05"
          eyebrow="Technologies"
          title={<>Built with a focused<br /><em>mobile and cloud stack.</em></>}
          headingId="servqly-technologies"
        />
        <ul className="servqly-detail__technology-list" aria-label="Technologies used">
          {servqlyProject.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </section>
    </main>
  )
}
