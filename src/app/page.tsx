import { Suspense } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default function Home() {
  return (
    <Suspense fallback={<Loading />}>
      <AuthenticatedHome />
    </Suspense>
  );
}

async function AuthenticatedHome() {
  await connection();

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  return (
    <main className="min-h-screen grid place-items-center bg-[#FFFBF5] p-6 text-[#645064]">
      <section className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-sm">
        <div className="text-5xl">🐰🐥</div>

        <h1 className="my-4 text-3xl font-bold">
          Welcome to Band Together!
        </h1>

        <p>Google sign-in successful.</p>

        <p className="my-4 text-sm">
          Learning access is not enabled yet.
        </p>

        <form action="/auth/signout" method="post">
          <button className="rounded-xl bg-[#E5DCF5] px-6 py-3">
            Sign out
          </button>
        </form>
      </section>
    </main>
  );
}

function Loading() {
  return (
    <main className="min-h-screen grid place-items-center bg-[#FFFBF5] text-[#645064]">
      <div className="text-center">
        <div className="animate-bounce text-5xl">
          🐰🐥
        </div>
        <p className="mt-4">
          Preparing your little garden...
        </p>
      </div>
    </main>
  );
}
