"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");

  async function handleRegister() {
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) return alert(error.message);

    if (data.user) {
      await supabase.from("profiles").insert({
        id: data.user.id,
        username,
      });
      alert("Registered successfully!");
    }
  }

  return (
    <div className="flex flex-col gap-4 w-64">
      <input placeholder="Username" onChange={e=>setUsername(e.target.value)} className="p-2 text-black"/>
      <input placeholder="Email" onChange={e=>setEmail(e.target.value)} className="p-2 text-black"/>
      <input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} className="p-2 text-black"/>
      <button onClick={handleRegister} className="bg-green-600 p-2 rounded">Register</button>
    </div>
  );
}
