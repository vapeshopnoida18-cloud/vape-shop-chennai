import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-white px-4 py-20 text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-[#d3a916]/40 bg-[#d3a916]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#7c6106]">
        404 • Page Not Found
      </span>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0f2433] sm:text-4xl">
        This page could not be found
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
        The link you followed may be outdated. Return to Vape Shop Chennai to
        browse our authentic devices, pods, and express delivery areas.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center justify-center rounded-lg bg-[#d3a916] px-5 py-2.5 text-sm font-bold text-[#0f2433] transition hover:bg-[#be9712]"
      >
        Back to Homepage
      </Link>
    </main>
  );
}
