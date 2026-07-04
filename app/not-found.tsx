import Link from "next/link";

export default function NotFound() {
  return <section className="not-found shell"><span>404</span><h1>Sidan har halkat ur systemet.</h1><p>Adressen finns inte, men resten av sajten är precis där vi lämnade den.</p><Link href="/">Till startsidan ↗</Link></section>;
}
