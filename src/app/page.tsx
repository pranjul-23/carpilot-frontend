import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col">
      <header className="border-b px-6 py-4 flex items-center justify-between">
        <span className="font-bold">CarPilot</span>
        <nav className="flex gap-3">
          <Link href="/login" className="px-3 py-1.5 text-sm">
            Sign in
          </Link>
          <Link
            href="/register"
            className="rounded bg-slate-900 px-3 py-1.5 text-sm text-white"
          >
            Register
          </Link>
        </nav>
      </header>

      <section className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <h1 className="text-3xl font-bold">CarPilot</h1>
        <p className="mt-2 max-w-md text-slate-600">
          On-demand verified drivers for car owners.
        </p>
        <div className="mt-6 flex gap-3">
          <Link
            href="/register"
            className="rounded bg-slate-900 px-5 py-2.5 text-sm text-white"
          >
            Create Account
          </Link>
          <Link
            href="/login"
            className="rounded border px-5 py-2.5 text-sm"
          >
            Sign in
          </Link>
        </div>
      </section>
    </main>
  );
}
