// Building blocks from the mock (design/mock/src/build.py) for pages that are not generated from it.

export const PHONE_HREF = 'tel:+31644052905';
export const PHONE = '06 44052905';

export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav className="bc" aria-label="Kruimelpad">
      <ol>
        <li>
          <a href="/">Home</a>
        </li>
        {items.map((it) => (
          <li key={it.name}>{it.href ? <a href={it.href}>{it.name}</a> : <span aria-current="page">{it.name}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}

export function Arrow() {
  return (
    <svg viewBox="0 0 22 12" aria-hidden="true">
      <path d="M0 6h20M15 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function EndCta({ title, text }: { title: string; text: string }) {
  return (
    <section className="endcta" aria-labelledby="end-h">
      <div className="wrap endcta-in">
        <div>
          <h2 className="h2" id="end-h">
            {title}
          </h2>
          <p>{text}</p>
        </div>
        <div className="acts">
          <a className="btn" href="/start-uw-project">
            Start uw project
          </a>
          <p className="pg-tel">
            Of bel Pouya direct<a href={PHONE_HREF}>{PHONE}</a>
          </p>
        </div>
      </div>
    </section>
  );
}

/** The services as the mega menu lists them. */
export const SERVICES = [
  { href: '/bouw/renovatie-verbouwing', title: 'Verbouwing', text: 'Een nieuwe indeling, ook als er muren uit moeten' },
  { href: '/bouw/aanbouw-uitbouw', title: 'Aanbouw en opbouw', text: 'Meer ruimte aan de achterkant of erbovenop' },
  { href: '/bouw/badkamerrenovatie', title: 'Badkamers', text: 'Van slopen tot de laatste tegel' },
  { href: '/bouw/afbouw', title: 'Afbouw', text: 'Wanden, plafonds en vloeren strak afgewerkt' },
  { href: '/interieur/maatwerkkasten', title: 'Maatwerkkasten', text: 'Precies passend in de nis of onder het dak' },
  { href: '/interieur/wandmeubels', title: 'Wandmeubels', text: 'Tv, boeken en opbergruimte in één wand' },
  { href: '/interieur/complete-interieurs', title: 'Complete interieurs', text: 'Alle kasten en meubels voor een ruimte in één ontwerp' },
];
