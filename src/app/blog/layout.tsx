import Link from "next/link";
import Logo from "@/components/Logo";
import Footer from "@/components/Footer";

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-5 sm:px-8">
        <Link href="/">
          <Logo />
        </Link>
        <Link className="font-semibold text-brand-600 underline-offset-4 hover:underline" href="/blog/">
          Blog
        </Link>
      </header>
      <main className="mx-auto max-w-5xl px-5 pt-9 pb-20 [overflow-wrap:anywhere] selection:bg-brand-soft sm:px-8 sm:pt-16">
        {children}
      </main>
      <Footer />
    </>
  );
}
