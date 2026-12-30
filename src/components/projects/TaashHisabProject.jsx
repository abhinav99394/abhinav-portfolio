import { ArrowLeft, ArrowRight, Calculator, History, Moon, Save, Smartphone, UsersRound } from 'lucide-react'
import { taashHisabProject } from '../../data/taashHisab.js'
import { SectionHeading } from '../PortfolioComponents.jsx'

export function TaashHisabProjectCard() {
  return (
    <article className="servqly-card taash-hisab-card">
      <div className="servqly-card__art taash-hisab-card__art" aria-label="CSS-based illustration of the Taash Hisab scorekeeping interface">
        <span className="servqly-card__art-label">ANDROID APPLICATION</span>
        <div className="taash-hisab-card__interface" aria-hidden="true">
          <div className="taash-hisab-card__interface-head">
            <span>Taash Hisab</span>
            <Moon size={12} />
          </div>
          <div className="taash-hisab-card__totals">
            <span><small>Plus</small><b>₹1,250</b></span>
            <span><small>Minus</small><b>₹860</b></span>
            <span><small>Net</small><b>+₹390</b></span>
          </div>
          <div className="taash-hisab-card__rows">
            <span><b>Arjun</b><i>+₹240</i></span>
            <span><b>Rahul</b><i>-₹120</i></span>
            <span><b>Neha</b><i>+₹270</i></span>
          </div>
        </div>
        <span className="servqly-card__art-note">ILLUSTRATION / NOT A SCREENSHOT</span>
      </div>
      <div className="servqly-card__content">
        <div className="servqly-card__eyebrow">
          <span className="project-card__dot" />
          HTML / JAVASCRIPT / CAPACITOR
        </div>
        <h3>Taash Hisab</h3>
        <p>{taashHisabProject.summary}</p>
        <ul className="servqly-card__highlights" aria-label="Taash Hisab highlights">
          <li>Offline scorekeeping</li>
          <li>Live settlements</li>
          <li>JSON backup + restore</li>
        </ul>
        <a className="button button--quiet servqly-card__link" href="#/projects/taash-hisab">
          Explore project <ArrowRight size={16} aria-hidden="true" />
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

function TaashOverviewArt() {
  return (
    <div className="taash-overview-art" aria-label="CSS-based illustration of Taash Hisab score and settlement flow">
      <span className="taash-overview-art__label">CARD-GAME SCOREKEEPING FLOW</span>
      <div className="taash-overview-art__phone" aria-hidden="true">
        <div className="taash-overview-art__phone-head">
          <span>Taash Hisab</span>
          <Moon size={13} />
        </div>
        <div className="taash-overview-art__balance">
          <span><small>Plus</small><b>₹1,250</b></span>
          <span><small>Minus</small><b>₹860</b></span>
          <span><small>Net</small><b>+₹390</b></span>
        </div>
        <div className="taash-overview-art__players">
          <span><UsersRound size={13} /><b>Arjun</b><i>+₹240</i></span>
          <span><UsersRound size={13} /><b>Rahul</b><i>-₹120</i></span>
          <span><UsersRound size={13} /><b>Neha</b><i>+₹270</i></span>
        </div>
        <div className="taash-overview-art__settlement">
          <span><Calculator size={13} /> Suggested settlements</span>
          <b>Rahul → Arjun ₹120</b>
        </div>
      </div>
      <div className="taash-overview-art__capabilities">
        <span><Smartphone size={14} /> Android</span>
        <span><Save size={14} /> Local backup</span>
        <span><History size={14} /> Game history</span>
      </div>
    </div>
  )
}

export function TaashHisabProjectPage() {
  return (
    <main className="servqly-detail section-wrap" id="project-content" tabIndex="-1">
      <a className="servqly-detail__back" href="/#projects">
        <ArrowLeft size={16} aria-hidden="true" /> Back to projects
      </a>
      <section className="servqly-detail__hero" aria-labelledby="taash-hisab-title">
        <div className="servqly-detail__hero-copy">
          <span className="servqly-detail__eyebrow">ANDROID APPLICATION / PROJECT</span>
          <h1 id="taash-hisab-title">Taash <span>Hisab</span></h1>
          <p className="servqly-detail__type">{taashHisabProject.title}</p>
          <p className="servqly-detail__summary">{taashHisabProject.summary}</p>
        </div>
        <TaashOverviewArt />
      </section>

      <section className="servqly-detail__section servqly-detail__overview">
        <SectionHeading
          number="01"
          eyebrow="Overview"
          title={<>Keep every balance clear,<br /><em>from play to settlement.</em></>}
          headingId="taash-hisab-overview"
        />
        <div className="servqly-detail__body">
          <p>{taashHisabProject.overview}</p>
        </div>
      </section>

      <div className="servqly-detail__feature-grid">
        <section className="servqly-detail__section servqly-detail__feature-panel">
          <SectionHeading
            number="02"
            eyebrow="Key features"
            title={<>Track scores.<br /><em>Review every settlement.</em></>}
            headingId="taash-hisab-features"
          />
          <FeatureList items={taashHisabProject.features} label="Taash Hisab key features" />
        </section>

        <section className="servqly-detail__section servqly-detail__feature-panel">
          <SectionHeading
            number="03"
            eyebrow="Development highlights"
            title={<>Exact calculations.<br /><em>Reliable local data.</em></>}
            headingId="taash-hisab-highlights"
          />
          <FeatureList items={taashHisabProject.highlights} label="Taash Hisab development highlights" />
          <div className="taash-hisab-detail__android">
            <h3>Android application</h3>
            <FeatureList items={taashHisabProject.android} label="Taash Hisab Android information" />
          </div>
        </section>
      </div>

      <section className="servqly-detail__section servqly-detail__technology">
        <SectionHeading
          number="04"
          eyebrow="Technologies"
          title={<>Offline web core,<br /><em>packaged for Android.</em></>}
          headingId="taash-hisab-technologies"
        />
        <ul className="servqly-detail__technology-list" aria-label="Technologies used">
          {taashHisabProject.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </section>
    </main>
  )
}
