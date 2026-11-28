import Link from "next/link";

// Target of the sitewide service link. Switch to "/work/3d-walkthroughs" once issue #50 ships.
export const WALKTHROUGH_HREF = "/spot/mailbox";

export default function LegalFooter() {
  return (
    <footer className="legal-footer">
      <Link href={WALKTHROUGH_HREF} className="legal-footer-cta">
        Order a 3D walkthrough of your business
      </Link>
      <Link href="/impressum">Impressum</Link>
      <Link href="/datenschutz">Datenschutz</Link>
    </footer>
  );
}
