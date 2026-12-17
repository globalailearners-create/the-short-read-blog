import Link from "next/link";

export const metadata = {
  title: "Cookie Policy",
  description: "Cookie Policy for The Short Read, including essential, analytics and advertising cookies and how to control them.",
  alternates: { canonical: "/cookie-policy" },
  openGraph: {
    title: "Cookie Policy | The Short Read",
    description: "Cookie Policy for The Short Read, including essential, analytics and advertising cookies and how to control them.",
    type: "website"
  }
};

export default function Page() {
  return (
    <div className="narrow infoPage">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / Cookie Policy
      </nav>
      <p className="kicker">The Short Read</p>
      <h1>Cookie Policy</h1>
      <p className="meta">Updated 16 December 2026</p>
      <h2>What cookies are</h2>
      <p>Cookies are small files stored by your browser. They can remember settings, measure visits, protect forms and help advertising partners serve and measure ads.</p>
      <h2>Cookies this site may use</h2>
      <p>Essential cookies support security and basic function. Analytics cookies, if enabled, help count visits and popular pages. Advertising cookies, after AdSense approval, may be set by Google and partners to serve ads and limit repeated ads.</p>
      <p>The Short Read does not use cookies to collect passwords or payment details. There is no reader account system on this site.</p>
      <h2>Your choices</h2>
      <p>You can block or delete cookies in browser settings. You can also use Google advertising settings to control personalised ads. Blocking all cookies may break some features on many websites.</p>
      <p>If a cookie banner is required in your region, the site owner should enable one before advertising goes live.</p>
      <p>
        Read next: <Link href="/">Latest short reads</Link> · <Link href="/about">About Us</Link> · 
        <Link href="/contact">Contact</Link>
      </p>
    </div>
  );
}
