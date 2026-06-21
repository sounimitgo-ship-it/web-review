import Link from "next/link";

interface MovieCardProps {
  id: string;
  title: string;
  poster_url?: string;
  release_year?: number;
}

export default function MovieCard({ id, title, poster_url, release_year }: MovieCardProps) {
  return (
    <Link href={`/movies/${id}`}>
      <div className="bg-gray-800 p-4 rounded cursor-pointer">
        {poster_url && (
          <img src={poster_url} alt={title} className="h-64 w-full object-cover mb-3" />
        )}
        <h2 className="text-xl">{title}</h2>
        {release_year && <p>{release_year}</p>}
      </div>
    </Link>
  );
}
