import { site, intro, categories, entries } from '../src/data/content'

// Turns "text [label](url) text" into text with links.
function RichText({ text }) {
  const parts = []
  const pattern = /\[([^\]]+)\]\(([^)]+)\)/g
  let last = 0
  let match
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index))
    parts.push(
      <a key={match.index} href={match[2]} target="_blank" rel="noopener noreferrer">
        {match[1]}
      </a>
    )
    last = match.index + match[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}

function ExternalHint() {
  return <span className="sr-only"> (opens in a new tab)</span>
}

function Entry({ entry }) {
  const primary = entry.url || entry.video || entry.presentation
  const extras = [
    entry.video && entry.video !== primary && { label: 'Video', href: entry.video },
    entry.presentation && entry.presentation !== primary && { label: 'Slides', href: entry.presentation },
  ].filter(Boolean)
  const meta =
    entry.showDetails === false ? [] : [entry.publisher, entry.label].filter(Boolean)

  return (
    <li className={primary ? 'entry entry--link' : 'entry'}>
      {entry.image ? (
        <img className="entry__thumb" src={entry.image} alt="" width="96" height="54" loading="lazy" decoding="async" />
      ) : (
        <span className="entry__thumb entry__thumb--text" aria-hidden="true">
          {entry.publisher}
        </span>
      )}
      <div className="entry__body">
        {primary ? (
          <a className="entry__title" href={primary} target="_blank" rel="noopener noreferrer">
            {entry.title}
            <span className="entry__arrow" aria-hidden="true">&nbsp;↗</span>
            <ExternalHint />
          </a>
        ) : (
          <span className="entry__title">{entry.title}</span>
        )}
        {meta.length ? <p className="entry__meta">{meta.join(' · ')}</p> : null}
        {extras.length ? (
          <p className="entry__extras">
            {extras.map((extra, i) => (
              <span key={extra.label}>
                {i > 0 ? ' · ' : null}
                <a href={extra.href} target="_blank" rel="noopener noreferrer">
                  {extra.label}&nbsp;↗
                  <ExternalHint />
                </a>
              </span>
            ))}
          </p>
        ) : null}
      </div>
    </li>
  )
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: site.url,
  image: `${site.url}${site.portrait.src}`,
  description: site.description,
  homeLocation: { '@type': 'Place', name: site.location },
  worksFor: { '@type': 'Organization', name: 'Odyssey', url: 'https://odysseysignal.com/' },
  sameAs: [site.linkedin],
}

export default function Home() {
  return (
    <>
      <main className="page">
        <header className="intro">
          <div className="intro__head">
            <img
              className="intro__portrait"
              src={site.portrait.srcMobile}
              srcSet={`${site.portrait.srcMobile} 462w, ${site.portrait.src} 726w`}
              sizes="88px"
              width="88"
              height="88"
              alt={site.portrait.alt}
              fetchPriority="high"
            />
            <h1>{site.name}</h1>
          </div>
          <div className="intro__text">
            {intro.paragraphs.map((paragraph, i) => (
              <p key={i}>
                <RichText text={paragraph} />
              </p>
            ))}
            <p>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
                <ExternalHint />
              </a>
            </p>
          </div>
        </header>

        {categories.map((category) => {
          const items = entries.filter((entry) => entry.category === category.title)

          if (!items.length && !category.text) return null

          return (
            <section key={category.id} className="area" aria-labelledby={`area-${category.id}`}>
              <h2 id={`area-${category.id}`}>{category.title}</h2>
              {category.text ? (
                <p className="area__text">
                  <RichText text={category.text} />
                </p>
              ) : null}
              {items.length ? (
                <ul className="entries">
                  {items.map((entry) => (
                    <Entry key={`${entry.title}-${entry.date}`} entry={entry} />
                  ))}
                </ul>
              ) : null}
            </section>
          )
        })}
      </main>

      <footer className="footer">
        <span>
          {site.name} · {site.location}
        </span>
        <span>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
            <ExternalHint />
          </a>
          {site.email ? (
            <>
              {' · '}
              <a href={`mailto:${site.email}`}>Email</a>
            </>
          ) : null}
        </span>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  )
}
