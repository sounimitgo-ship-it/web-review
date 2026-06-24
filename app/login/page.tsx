"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export const dynamic = 'force-dynamic';
export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin() {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return alert(error.message);
    alert("Logged in successfully!");
  }

  return (
    <div className="flex flex-col gap-4 w-64">
      <input placeholder="Email" onChange={e=>setEmail(e.target.value)} className="p-2 text-black"/>
      <input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} className="p-2 text-black"/>
      <button onClick={handleLogin} className="bg-blue-600 p-2 rounded">Login</button>
    </div>
  );
}
