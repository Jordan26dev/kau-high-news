"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("A page failed to load.", error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-[55vh] w-full max-w-5xl items-center px-4 py-16 sm:px-6">
      <section role="alert" className="w-full border-y-2 border-[#5b1212] bg-[#fffdf7] p-8 sm:p-12">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-amber-800">KHPES News</p>
        <h1 className="mt-4 font-serif text-4xl font-bold text-[#3b0a0a] sm:text-5xl">This page couldn’t load.</h1>
        <p className="mt-4 max-w-2xl text-lg leading-7 text-slate-700">
          Please try again. If you’re offline, check your connection and retry when you’re back online.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex min-h-11 items-center border border-[#7f1919] bg-[#7f1919] px-5 py-3 font-semibold text-white hover:bg-[#5b1212] focus:outline-none focus:ring-2 focus:ring-[#7f1919] focus:ring-offset-2"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center border border-[#7f1919] px-5 py-3 font-semibold text-[#7f1919] hover:bg-[#fff6dc] focus:outline-none focus:ring-2 focus:ring-[#7f1919] focus:ring-offset-2"
          >
            Return to KHPES News
          </Link>
        </div>
      </section>
    </main>
  );
}
