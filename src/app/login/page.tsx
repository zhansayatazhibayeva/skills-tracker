import { login, signup } from "./actions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string }>;
}) {
  const params = await searchParams;
  const message = params?.message;

  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-md rounded-2xl border p-6 shadow-sm">
        <h1 className="text-2xl font-bold mb-6">Login</h1>

        <form className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="border rounded-xl px-4 py-2"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="border rounded-xl px-4 py-2"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button formAction={login} className="rounded-xl border px-4 py-2">
              Sign In
            </button>

            <button formAction={signup} className="rounded-xl border px-4 py-2">
              Sign Up
            </button>
          </div>

          {message ? (
            <p className="text-sm text-red-600 pt-2">{message}</p>
          ) : null}
        </form>
      </div>
    </main>
  );
}
