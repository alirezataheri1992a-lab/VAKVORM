import Script from 'next/script';
import Header from './Header';
import MobileMenu from './MobileMenu';
import Footer from './Footer';
import ActionBar from './ActionBar';

/**
 * The page frame from the mock: skip link, header with mobile menu, main, footer and the mobile action bar.
 * `className` carries what the mock puts on <body> (pg pg--slug …); `home` keeps the homepage's in-page anchors.
 * Page scripts load after hydration; links are plain <a>, so each page load runs its script once.
 */
export default function Shell({
  className = '',
  home = false,
  nav,
  noAbar = false,
  script,
  children,
}: {
  className?: string;
  home?: boolean;
  nav?: string;
  noAbar?: boolean;
  script?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className || undefined}>
      <a className="skip" href="#main">
        Naar de inhoud
      </a>
      <Header nav={nav} home={home} />
      <MobileMenu home={home} />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer home={home} />
      {!noAbar && <ActionBar home={home} />}
      {/* React does not render the muted attribute; autoplaying films need it */}
      <script
        dangerouslySetInnerHTML={{ __html: "document.querySelectorAll('video').forEach(function(v){v.muted=true})" }}
      />
      {script && <Script src={script} strategy="afterInteractive" />}
    </div>
  );
}
