"use client";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useParams } from "next/navigation";

export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState<any>(null);
  const [reviews, setReviews] = useState<any[]>([]);
  const [content, setContent] = useState("");
  const [rating, setRating] = useState(5);

  useEffect(() => {
    fetchMovie();
    fetchReviews();
  }, []);

  async function fetchMovie() {
    const { data } = await supabase.from("movies").select("*").eq("id", id).single();
    setMovie(data);
  }

  async function fetchReviews() {
    const { data } = await supabase
      .from("reviews")
      .select("*, profiles(username)")
      .eq("movie_id", id);
    setReviews(data || []);
  }

  async function addReview() {
    const { data: user } = await supabase.auth.getUser();
    if (!user?.user) return alert("Login first");

    await supabase.from("reviews").insert({
      movie_id: id,
      user_id: user.user.id,
      rating,
      content,
    });

    setContent("");
    fetchReviews();
  }

  if (!movie) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl mb-4">{movie.title}</h1>
      {movie.poster_url && <img src={movie.poster_url} className="h-64 mb-4"/>}
      <p>{movie.description}</p>

      <div className="my-6">
        <textarea placeholder="Write review" value={content} onChange={e=>setContent(e.target.value)} className="w-full p-2 text-black"/>
        <input type="number" min={1} max={5} value={rating} onChange={e=>setRating(Number(e.target.value))} className="p-2 text-black"/>
        <button onClick={addReview} className="bg-blue-600 p-2 rounded mt-2">Submit Review</button>
      </div>

      <h2 className="text-xl mb-2">Reviews</h2>
      {reviews.map(r => (
        <div key={r.id} className="bg-gray-800 p-4 mb-4">
          <p>{r.profiles?.username}</p>
          <p>⭐ {r.rating}</p>
          <p>{r.content}</p>
        </div>
      ))}
    </div>
  );
}
