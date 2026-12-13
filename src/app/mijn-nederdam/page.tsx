// Generated from design/mock by scripts/port-mock.mjs. Edit the mock and re-run, or edit here and stop re-running.
import type React from 'react';
import type { Metadata } from 'next';
import Shell from '@/components/site/Shell';

export const metadata: Metadata = {
  title: { absolute: "Inloggen bij Mijn Nederdam | Nederdam Bouw & Interieur" },
  description: "Log in bij Mijn Nederdam om uw project te volgen.",
  alternates: { canonical: "/mijn-nederdam" },
};

export default function Page() {
  return (
    <Shell className="pg pg--mijn-nederdam pg--login" noAbar script="/js/p/mijn-nederdam.js">
      {" "}<div className="login">{" "}<aside className="login-side" aria-labelledby="ls-h">{" "}<figure className="pic" data-ph="M-01"><img src="/img/mijn/m01-v2.webp" alt="" width="1024" height="1536" decoding="async" fetchPriority="high" /></figure>{" "}<div className="ov">{" "}<h2 id="ls-h">Uw project, op één plek</h2>{" "}<ul>{" "}<li>De planning en wat er deze week gebeurt</li>{" "}<li>Uw offertes en facturen</li>{" "}<li>Tekeningen en gekozen materialen</li>{" "}</ul>{" "}</div>{" "}</aside>{" "}<div className="login-main">{" "}<div className="login-box">{" "}<h1>Inloggen bij Mijn Nederdam</h1>{" "}<p className="lead">Voor klanten en medewerkers van Nederdam.</p>{" "}<form className="lform" id="login" noValidate>{" "}<div className="fld"><label htmlFor="l-em">E-mailadres</label><input id="l-em" name="email" type="email" autoComplete="username" inputMode="email" aria-describedby="l-em-e" /><p className="err" id="l-em-e" role="alert"></p></div>{" "}<div className="fld"><label htmlFor="l-pw">Wachtwoord</label><div className="pw"><input id="l-pw" name="wachtwoord" type="password" autoComplete="current-password" aria-describedby="l-pw-e" /><button type="button" id="l-show" aria-pressed="false" aria-controls="l-pw">Toon</button></div><p className="err" id="l-pw-e" role="alert"></p></div>{" "}<div className="row"><label className="chk"><input type="checkbox" name="onthoud" />Ingelogd blijven</label><a className="lnk" href="#">Wachtwoord vergeten?</a></div>{" "}<button className="btn" type="submit">Inloggen</button>{" "}</form>{" "}<div className="lform-ok" id="login-ok" hidden><p tabIndex={-1}>{"Mijn Nederdam is nog in ontwikkeling. Wilt u iets weten over uw project? Bel Pouya op "}<a className="nb" href="tel:+31644052905">06 44052905</a>.</p></div>{" "}<div className="login-note">{" "}<p>Nog geen account? Dat maken we voor u aan zodra uw project begint. U krijgt dan een e-mail met een link om uw wachtwoord te kiezen.</p>{" "}<p>{"Lukt inloggen niet? Bel Pouya op "}<a className="nb" href="tel:+31644052905">06 44052905</a>.</p>{" "}</div>{" "}</div>{" "}</div>{" "}</div>{" "}
    </Shell>
  );
}
