import Shell from '@/components/site/Shell';

export default function NotFound() {
  return (
    <Shell className="pg pg--404" script="/js/site.js">
      <section className="ph wrap">
        <div className="ph-grid">
          <div>
            <h1>Deze pagina bestaat niet</h1>
            <p className="lead">De link is misschien oud, of de pagina is verhuisd.</p>
            <div className="acts">
              <a className="btn" href="/">
                Naar de homepage
              </a>
              <a className="tl" href="/contact">
                Neem contact op
              </a>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
