"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function CreateMovie() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [releaseYear, setReleaseYear] = useState("");
  const [file, setFile] = useState<File | null>(null);

  async function handleUpload() {
    if (!file) return null;
    const fileName = `${Date.now()}-${file.name}`;
    const { error } = await supabase.storage.from("posters").upload(fileName, file);
    if (error) {
      alert(error.message);
      return null;
    }
    const { data } = supabase.storage.from("posters").getPublicUrl(fileName);
    return data.publicUrl;
  }

  async function handleSubmit() {
    const poster_url = await handleUpload();
    if (!poster_url) return;

    const { error } = await supabase.from("movies").insert({
      title,
      description,
      release_year: Number(releaseYear),
      poster_url,
    });

    if (error) alert(error.message);
    else alert("Movie added successfully!");
  }

  return (
    <div className="flex flex-col gap-4 w-96">
      <input placeholder="Title" onChange={e=>setTitle(e.target.value)} className="p-2 text-black"/>
      <textarea placeholder="Description" onChange={e=>setDescription(e.target.value)} className="p-2 text-black"/>
      <input placeholder="Release Year" type="number" onChange={e=>setReleaseYear(e.target.value)} className="p-2 text-black"/>
      <input type="file" onChange={e=>setFile(e.target.files?.[0] || null)} className="p-2 text-black"/>
      <button onClick={handleSubmit} className="bg-green-600 p-2 rounded">Add Movie</button>
    </div>
  );
}
