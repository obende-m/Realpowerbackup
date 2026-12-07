import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-paper pb-28 pt-[calc(var(--header-h)+6rem)]">
      <div className="wrap max-w-3xl">
        <p className="eyebrow text-leaf-600">Error 404</p>
        <h1 className="mt-5 text-[clamp(2.4rem,5vw,4rem)] font-bold leading-[1.04] tracking-[-0.04em] text-forest-800">
          This page has lost power.
        </h1>
        <p className="lede mt-5">The page you were looking for does not exist or has moved.</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn btn-primary">
            Back to the homepage
          </Link>
          <Link href="/contact" className="btn btn-outline">
            Contact our team
          </Link>
        </div>
      </div>
    </section>
  );
}
