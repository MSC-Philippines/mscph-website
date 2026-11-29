import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-16 text-center">
      <h1 className="text-6xl font-black">404</h1>
      <p className="text-lg">This page doesn&apos;t exist yet.</p>
      <Link href="/" className="rounded bg-brand-red px-5 py-2 font-bold uppercase">
        Back to home
      </Link>
    </main>
  );
}
