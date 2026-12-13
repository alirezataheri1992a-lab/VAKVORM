// Generated from design/mock by scripts/port-mock.mjs. Edit the mock and re-run, or edit here and stop re-running.
import type React from 'react';
import type { Metadata } from 'next';
import Shell from '@/components/site/Shell';

export const metadata: Metadata = {
  title: { absolute: "Kennisbank | Nederdam Bouw & Interieur" },
  description: "Uitleg van Nederdam over verbouwen en maatwerk: een dragende muur weghalen, een vergunning voor uw aanbouw, en de keus tussen een maatwerkkast en kant-en-klaar.",
  alternates: { canonical: "/kennisbank" },
};

export default function Page() {
  return (
    <Shell className="pg pg--kennisbank" script="/js/p/kennisbank.js">
      {" "}<style dangerouslySetInnerHTML={{ __html: "\n.pg--kennisbank .ph{padding-bottom:0}\n" }} />{" "}<section className="ph wrap" aria-labelledby="ph-h">{" "}<nav className="bc" aria-label="Kruimelpad"><ol><li><a href="/">Home</a></li><li><span aria-current="page">Kennisbank</span></li></ol></nav>{" "}<h1 id="ph-h">Kennisbank</h1>{" "}<p className="lead">Vragen die we vaak horen bij een eerste bezoek, uitgebreider beantwoord.</p>{" "}</section>{" "}<section className="sec wrap" aria-labelledby="kb-h">{" "}<h2 className="vh" id="kb-h">Artikelen</h2>{" "}<ul className="kb">{" "}<li><a href="/kennisbank/dragende-muur"><span><span className="tt">Een dragende muur weghalen: zo gaat dat</span><span className="ex">Hoe u een dragende muur herkent, wat de constructeur doet en wat stempelen, een stalen balk en de vergunning betekenen voor uw planning.</span></span><svg viewBox="0 0 22 12" aria-hidden="true"><path d="M0 6h20M15 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5"></path></svg></a></li>{" "}<li><a href="/kennisbank/vergunning-aanbouw"><span><span className="tt">Heb ik een vergunning nodig voor mijn aanbouw?</span><span className="ex">Wanneer een aanbouw vergunningsvrij kan, en hoe u dat zelf checkt in het Omgevingsloket.</span></span><svg viewBox="0 0 22 12" aria-hidden="true"><path d="M0 6h20M15 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5"></path></svg></a></li>{" "}<li><a href="/kennisbank/maatwerk-of-standaard"><span><span className="tt">Maatwerkkast of kant-en-klaar: wat past bij u?</span><span className="ex">Wanneer een losse kast prima is en wanneer maatwerk loont, met een vergelijking van materialen, maten en montage.</span></span><svg viewBox="0 0 22 12" aria-hidden="true"><path d="M0 6h20M15 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5"></path></svg></a></li>{" "}</ul>{" "}</section>{" "}<section className="endcta" aria-labelledby="end-h"><div className="wrap endcta-in"><div><h2 className="h2" id="end-h">Liever meteen met iemand praten?</h2><p>Vertel in drie korte vragen wat u van plan bent. Binnen 3 werkdagen belt of mailt Pouya u voor een vrijblijvend gesprek.</p></div><div className="acts"><a className="btn" href="/start-uw-project">Start uw project</a><p className="pg-tel">Of bel Pouya direct<a href="tel:+31644052905">06 44052905</a></p></div></div></section>{" "}
    </Shell>
  );
}
