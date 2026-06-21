"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function Profile() {
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  async function fetchProfile() {
    const { data: user } = await supabase.auth.getUser();
    if (!user?.user) return;

    const { data } = await supabase.from("profiles").select("*").eq("id", user.user.id).single();
    setProfile(data);
  }

  if (!profile) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl">Profile</h1>
      <p>Username: {profile.username}</p>
      <p>User ID: {profile.id}</p>
    </div>
  );
}
