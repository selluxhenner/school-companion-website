import Link from "next/link";
import Logo from "@/components/Logo";
import Ziel from "./Ziel";

const title = "Welche Note brauchst du noch?";
const description = "Rechne mit deinem Schnitt aus, welche Note du in der nächsten Prüfung für dein Ziel brauchst.";
export const metadata = {
  title, description, robots: { index: false }, alternates: { canonical: "/ig/" },
  openGraph: { title, description, url: "/ig/" }, twitter: { title, description },
};

export default function Instagram() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-6 text-ink selection:bg-brand-soft sm:px-10 sm:py-16 [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-4 [&_:focus-visible]:outline-brand-600">
      <Link href="/" className="inline-block"><Logo /></Link>
      <h1 className="mt-7 max-w-[19ch] text-4xl font-extrabold tracking-tight sm:mt-12 sm:text-6xl">{title}</h1>
      <Ziel />
      <footer className="mt-10 flex flex-wrap gap-6 text-sm underline underline-offset-4">
        <Link href="/notenrechner/">Weitere Notenrechner</Link>
        <Link href="/privacy/">Datenschutz</Link>
        <Link href="/support/">Support</Link>
      </footer>
    </main>
  );
}
