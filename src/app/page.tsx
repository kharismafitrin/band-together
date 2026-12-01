import { Suspense } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import Garden from "./garden";
async function PrivateHome() {
  await connection();
  const db = await createClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) redirect("/login");
  const { data: player, error } = await db.rpc("get_current_player");
  if (error || !player?.is_active)
    return (
      <main>
        Learning access unavailable.
        <form action="/auth/signout" method="post">
          <button>Sign out</button>
        </form>
      </main>
    );
  return <Garden player={player} />;
}
export default function Home() {
  return (
    <Suspense fallback={<main>🌷 Opening your garden…</main>}>
      <PrivateHome />
    </Suspense>
  );
}
