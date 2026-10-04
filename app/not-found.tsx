import Link from "next/link";

export default function NotFound() {
  return (
    <section className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-xl">
        <h1 className="text-4xl font-semibold tracking-tight">Page not found</h1>
        <p className="mt-4 text-muted">That URL is not part of the IVX Learn site.</p>
        <Link href="/" className="mt-8 inline-block text-accent hover:underline">
          Go home
        </Link>
      </div>
    </section>
  );
}
