import { Link } from "react-router-dom";
import { useUserStore } from "../store/useUserStore.js";

export default function HomePage() {
  const user = useUserStore((state) => state.user);

  return (
    <div className="space-y-12">
      <section className="overflow-hidden rounded-3xl bg-zinc-900 px-8 py-16 text-white sm:px-12">
        <p className="text-sm font-medium uppercase tracking-widest text-brand">Cartly</p>
        <h1 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
          {user ? `Welcome back, ${user.name.split(" ")[0]}.` : "Good things, delivered simply."}
        </h1>
        <p className="mt-4 max-w-xl text-zinc-400">
          {user
            ? "The catalogue is on its way. You'll be able to browse and buy right here soon."
            : "Create an account to be ready when the store opens."}
        </p>
        {!user && (
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/signup" className="rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-zinc-900 transition hover:bg-white">
              Create an account
            </Link>
            <Link to="/login" className="rounded-lg border border-zinc-700 px-5 py-2.5 text-sm font-semibold transition hover:border-zinc-500">
              Log in
            </Link>
          </div>
        )}
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-xl font-semibold tracking-tight">Products</h2>
          <span className="text-sm text-zinc-500">Coming soon</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="rounded-2xl border border-dashed border-zinc-300 bg-white p-4">
              <div className="aspect-square rounded-xl bg-zinc-100" />
              <div className="mt-4 h-3 w-2/3 rounded bg-zinc-100" />
              <div className="mt-2 h-3 w-1/3 rounded bg-zinc-100" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
