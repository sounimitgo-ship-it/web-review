"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import MovieCard from "@/components/MovieCard";

export default function Home() {
  const [movies, setMovies] = useState<any[]>([]);

  useEffect(() => {
    fetchMovies();
  }, []);

  async function fetchMovies() {
    const { data } = await supabase.from("movies").select("*").order("created_at", { ascending: false });
    setMovies(data || []);
  }

  return (
    <div className="grid grid-cols-3 gap-6">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          id={movie.id}
          title={movie.title}
          poster_url={movie.poster_url}
          release_year={movie.release_year}
        />
      ))}
    </div>
  );
}
