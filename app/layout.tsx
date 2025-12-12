import type { ReactNode } from "react";
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Agentic Playground",
  description: "Interactive testing surface powered by Next.js and Tailwind CSS"
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="mx-auto min-h-screen w-full max-w-5xl px-4 py-10">
          <header className="flex flex-col gap-2 pb-8">
            <h1 className="text-4xl font-semibold tracking-tight text-white">
              Agentic Testing Surface
            </h1>
            <p className="max-w-2xl text-lg text-slate-300">
              Use the widgets below to explore interactions, verify behaviors, and
              stress-test UI updates without needing a backend connection.
            </p>
          </header>
          <main className="grid gap-6 lg:grid-cols-[2fr_3fr]" aria-live="polite">
            {children}
          </main>
          <footer className="pt-10 text-sm text-slate-500">
            Built autonomously by an agentic workflow. Updates hot-reload via Next.js.
          </footer>
        </div>
      </body>
    </html>
  );
}
