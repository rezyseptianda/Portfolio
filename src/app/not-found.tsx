import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-canvas px-5 text-center">
      <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
        404 / Page Not Found
      </p>
      <h1 className="mt-4 font-display text-[clamp(3rem,10vw,7rem)] leading-[0.9] text-ink uppercase">
        Lost in space
      </h1>
      <p className="mt-5 max-w-[44ch] text-base leading-7 text-muted">
        The route you requested does not exist. Head back to Rezy
        Septianda&apos;s portfolio to explore experience, projects, and contact
        details.
      </p>
      <Link
        href="/"
        data-cursor="HOME"
        className="focus-ring mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-7 font-mono text-xs font-semibold tracking-[0.14em] text-canvas uppercase transition-transform hover:scale-[1.03]"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        <span>Back Home</span>
      </Link>
    </main>
  );
}
