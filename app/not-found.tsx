import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <div className="font-display text-[20vw] leading-none text-border select-none mb-4">
        404
      </div>
      <h2 className="font-display text-3xl tracking-[3px] mb-3">NOT FOUND</h2>
      <p className="font-mono text-xs text-muted tracking-widest mb-8">
        The item you&apos;re looking for doesn&apos;t exist in the catalog.
      </p>
      <Link
        href="/"
        className="font-mono text-[10px] tracking-widest uppercase px-6 py-3 border border-accent text-accent hover:bg-accent hover:text-black transition-all"
      >
        Back to Catalog
      </Link>
    </div>
  );
}
