import { LogIn } from "lucide-react";
import Link from "next/link";
import { Montserrat, Inter } from "next/font/google";
import { createClient } from "../lib/supabase/server";
import { logout } from "../app/login/actions";

const montserrat = Montserrat({
  subsets: ["latin"],
});
const inter = Inter({
  subsets: ["latin"],
});
// eslint-disable-next-line @next/next/no-async-client-component
export default async function Navbar() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <nav className="w-full border-b bg-white">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <Link href={user ? "/dashboard" : "/"} className="text-xl font-bold">
          Skills Tracker
        </Link>
        {user ? (
          <>
            <span>{user.email}</span>
            <form action={logout}>
              <button
                className={`rounded-lg border px-4 py-2 text-sm font-medium ${inter.className} font-light`}
              >
                Log Out
              </button>
            </form>
          </>
        ) : (
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className={`rounded-lg border px-4 py-2 text-sm font-medium ${inter.className} font-light`}
            >
              Sign In
            </Link>

            <Link
              href="/logout"
              className={`rounded-lg border px-4 py-2 text-sm font-medium ${inter.className} font-light`}
            >
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
