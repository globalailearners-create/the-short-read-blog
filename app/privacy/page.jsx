import Link from "next/link";

export const metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for The Short Read, including cookies, advertising, analytics, external links and reader choices.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy | The Short Read",
    description: "Privacy Policy for The Short Read, including cookies, advertising, analytics, external links and reader choices.",
    type: "website"
  }
};

export default function Page() {
  return (
    <div className="narrow infoPage">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / Privacy Policy
      </nav>
      <p className="kicker">The Short Read</p>
      <h1>Privacy Policy</h1>
      <p className="meta">Updated 26 December 2026</p>
      <h2>Information we collect</h2>
      <p>The Short Read does not offer accounts, signup forms or a newsletter. We do not ask readers to submit personal information to read articles.</p>
      <p>Hosting and security services may record standard server logs such as IP address, browser type, pages visited and time of visit. These logs help keep the site secure and working.</p>
      <h2>Cookies and advertising</h2>
      <p>This site uses cookies for basic function, analytics and advertising. Google AdSense and third party vendors, including Google, use cookies to serve ads based on visits to this and other websites. Google advertising cookies enable Google and its partners to serve ads based on visits to this site and other sites on the internet.</p>
      <p>Readers can opt out of personalised advertising through Google Ads Settings at adssettings.google.com, control cookies in browser settings, and use www.aboutads.info choices where available. Visitors in the EEA, UK and Switzerland may see a consent message for advertising cookies. Blocking cookies may affect some site features.</p>
      <h2>Analytics and external links</h2>
      <p>Google Analytics is used to understand which articles help readers and which pages need improvement. Reports are reviewed in aggregate where possible.</p>
      <p>Articles link to outside websites for sources, image credits and products. Those websites have their own privacy policies. The Short Read is not responsible for outside content or practices.</p>
      <h2>Children and changes</h2>
      <p>The Short Read is a general audience blog and does not knowingly collect personal information from children.</p>
      <p>This policy may change when advertising, analytics or hosting tools change. The updated date on this page will change with it. Contact email: globalailearners@gmail.com.</p>
      <p>
        Read next: <Link href="/">Latest short reads</Link> · <Link href="/about">About Us</Link> · 
        <Link href="/about">About Us</Link> · <Link href="/contact">Contact</Link>
      </p>
    </div>
  );
}
