import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { areas, getArea } from '@/lib/areas';
import Shell from '@/components/site/Shell';
import { Breadcrumbs, EndCta, PHONE, PHONE_HREF, SERVICES } from '@/components/site/PageParts';

export const dynamicParams = false;

export function generateStaticParams() {
  return areas.map((a) => ({ plaats: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ plaats: string }> }): Promise<Metadata> {
  const area = getArea((await params).plaats);
  if (!area) return {};
  return {
    title: { absolute: `Aannemer in ${area.name}: verbouwing en maatwerk interieur | Nederdam Bouw & Interieur` },
    description: `Verbouwing, aanbouw, badkamer of maatwerk interieur in ${area.name}? Nederdam: Pouya leidt uw project, de kasten komen uit onze eigen werkplaats.`,
    alternates: { canonical: `/werkgebied/${area.slug}` },
  };
}

export default async function AreaPage({ params }: { params: Promise<{ plaats: string }> }) {
  const area = getArea((await params).plaats);
  if (!area) notFound();
  const others = areas.filter((a) => a.slug !== area.slug);

  return (
    <Shell className="pg pg--werkgebied" script="/js/site.js">
      <section className="ph wrap">
        <Breadcrumbs items={[{ name: 'Werkgebied', href: '/werkgebied' }, { name: area.name }]} />
        <div className="ph-grid">
          <div>
            <h1>Aannemer in {area.name}</h1>
            <p className="lead">{area.intro}</p>
            <div className="acts">
              <a className="btn" href="/start-uw-project">
                Start uw project
              </a>
              <a className="tl" href={PHONE_HREF}>
                Bel Pouya: {PHONE}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="sec wrap" aria-labelledby="dn-h">
        <div className="sec-head">
          <h2 className="h2" id="dn-h">
            Wat we in {area.name} doen
          </h2>
          <p className="lead">
            Een nieuwbouwwoning in {area.name}? Lees hoe we <a href="/nieuwbouw">van sleutel tot thuis</a> werken.
          </p>
        </div>
        <ul className="scope scope--go">
          {SERVICES.map((s) => (
            <li key={s.href}>
              <h3>
                <a href={s.href}>{s.title}</a>
              </h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec sec--alt" aria-labelledby="lc-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="h2" id="lc-h">
              Verbouwen in {area.name}
            </h2>
            <p className="lead">{area.housing}</p>
          </div>
          <ul className="scope scope--3">
            {area.notes.map((n) => (
              <li key={n.title}>
                <h3>{n.title}</h3>
                <p>{n.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec wrap" aria-labelledby="om-h">
        <div className="split">
          <div className="txt">
            <h2 className="h2" id="om-h">
              Ook in de omgeving
            </h2>
            <p>We werken ook in {area.nearby.join(', ')}, en verder in de rest van Nederland.</p>
          </div>
          <div className="txt">
            <p>
              {others.map((o, i) => (
                <span key={o.slug}>
                  {i > 0 && ' · '}
                  <a href={`/werkgebied/${o.slug}`}>Aannemer in {o.name}</a>
                </span>
              ))}
              {' · '}
              <a href="/werkgebied">Heel het werkgebied</a>
            </p>
          </div>
        </div>
      </section>

      <EndCta
        title={`Plannen in ${area.name}?`}
        text="Drie korte vragen. Binnen 3 werkdagen belt of mailt Pouya u voor een vrijblijvend gesprek."
      />
    </Shell>
  );
}
