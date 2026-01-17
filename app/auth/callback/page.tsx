"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function CallbackPage() {
  const router = useRouter();

  useEffect(() => {
    const handleAuth = async () => {
      const { data } = await supabase.auth.getSession();

      if (!data.session) return;

      const user = data.session.user;

      await supabase.from("profiles").upsert({
        id: user.id,
        first_name: user.user_metadata.full_name?.split(" ")[0] ?? "",
        surname: user.user_metadata.full_name?.split(" ")[1] ?? "",
        role_id: 1,
      });

      router.push("/");
    };

    handleAuth();
  }, []);

  return (
    <div className="flex justify-center items-center h-screen">
      <p className="text-center font-medium">Signing you in ...</p>
    </div>
  );
}
