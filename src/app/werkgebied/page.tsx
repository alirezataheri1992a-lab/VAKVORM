import type { Metadata } from 'next';
import { areas, provinces } from '@/lib/areas';
import Shell from '@/components/site/Shell';
import { Breadcrumbs, EndCta, PHONE, PHONE_HREF } from '@/components/site/PageParts';

export const metadata: Metadata = {
  title: { absolute: 'Werkgebied: Utrecht, Rotterdam, Amsterdam en heel Nederland | Nederdam Bouw & Interieur' },
  description:
    'Nederdam werkt in heel Nederland, met Utrecht, Rotterdam en Amsterdam als vaste werkgebieden. Verbouwing en maatwerk interieur uit onze eigen werkplaats in Barneveld.',
  alternates: { canonical: '/werkgebied' },
};

export default function WerkgebiedPage() {
  return (
    <Shell className="pg pg--werkgebied" script="/js/site.js">
      <section className="ph wrap">
        <Breadcrumbs items={[{ name: 'Werkgebied' }]} />
        <div className="ph-grid">
          <div>
            <h1>Werkgebied</h1>
            <p className="lead">
              We werken door heel Nederland, met Utrecht, Rotterdam en Amsterdam als vaste werkgebieden. De kasten en
              meubels maken we in onze werkplaats in Barneveld en monteren we bij u thuis.
            </p>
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

      <section className="sec wrap" aria-labelledby="st-h">
        <div className="sec-head">
          <h2 className="h2" id="st-h">
            Steden
          </h2>
        </div>
        <ul className="scope scope--3 scope--go">
          {areas.map((a) => (
            <li key={a.slug}>
              <h3>
                <a href={`/werkgebied/${a.slug}`}>{a.name}</a>
              </h3>
              <p>{a.housing}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec sec--alt" aria-labelledby="nl-h">
        <div className="wrap split">
          <div className="txt">
            <h2 className="h2" id="nl-h">
              Ook buiten deze steden
            </h2>
            <p>
              Woont u ergens anders? We nemen ook projecten aan in de rest van het land. Vertel ons wat u wilt laten
              doen, dan bespreken we de plannen en de planning.
            </p>
          </div>
          <div className="txt">
            <p>We werken in alle twaalf provincies: {provinces.join(', ')}.</p>
          </div>
        </div>
      </section>

      <EndCta
        title="Vertel ons waar en wat"
        text="Drie korte vragen. Binnen 3 werkdagen belt of mailt Pouya u voor een vrijblijvend gesprek."
      />
    </Shell>
  );
}
