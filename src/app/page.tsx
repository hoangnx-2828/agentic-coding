import { redirect } from "next/navigation";
import { createClient } from "@/libs/supabase/server";

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // TODO: Replace with actual home page content
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#00101A] text-white">
      <p>Welcome to SAA 2025</p>
    </div>
  );
}
