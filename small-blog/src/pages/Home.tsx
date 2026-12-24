import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/axios";
import type { Post } from "../types";

export const Home = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await api.get<Post[]>("/posts");
        setPosts(response.data);
      } catch {
        setError("Failed to load posts.Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  return (
    <main className="min-h-screen bg-[#fffdfb] text-[#352824]">
      <section className="relative isolate overflow-hidden bg-[#fbf1ef]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-1/2 hidden h-[27rem] w-[27rem] -translate-y-1/2 items-center justify-center rounded-full border border-[#d6aaa4]/40 lg:flex"
        >
          <div className="flex h-[21rem] w-[21rem] items-center justify-center rounded-full border border-[#d6aaa4]/50">
            <div className="flex h-[15rem] w-[15rem] items-center justify-center rounded-full bg-[#f5ded9]/70">
              <div className="h-24 w-24 rounded-full bg-[#e7c2bb]/50" />
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-28 h-72 w-72 rounded-full bg-white/50 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-10 lg:py-32">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#a66e68]">
              A journal for the curious
            </p>
            <h1 className="mt-7 font-serif text-5xl leading-[1.06] tracking-tight text-[#352824] sm:text-6xl lg:text-7xl">
              Stories Worth Sharing.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-[#725e58] sm:text-lg sm:leading-8">
              Thoughtful ideas, fresh perspectives, and little moments worth
              passing along. Find your next favorite read.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:px-10">
        <div className="mb-9 flex flex-col gap-3 border-b border-[#eaded8] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#a66e68]">
              Latest stories
            </p>
            <h2 className="mt-3 font-serif text-3xl tracking-tight text-[#352824] sm:text-4xl">
              On the blog
            </h2>
          </div>
          {!loading && !error && posts.length > 0 && (
            <p className="text-sm text-[#8b7770]">
              {posts.length} {posts.length === 1 ? "story" : "stories"}
            </p>
          )}
        </div>

        {loading ? (
          <p
            className="rounded-2xl border border-[#eee3dd] bg-white px-6 py-8 text-center text-[#8b7770]"
            role="status"
          >
            Gathering the latest stories...
          </p>
        ) : error ? (
          <p
            className="rounded-2xl border border-red-200 bg-white px-6 py-8 text-center text-red-500"
            role="alert"
          >
            {error}
          </p>
        ) : posts.length === 0 ? (
          <p className="rounded-2xl border border-[#eee3dd] bg-white px-6 py-8 text-center text-[#8b7770]">
            No posts yet.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <Link
                key={post.id}
                to={`/posts/${post.id}`}
                className="group flex h-full flex-col rounded-3xl border border-[#eee3dd] bg-white p-7 shadow-[0_8px_30px_rgba(70,44,37,0.06)] transition duration-300 hover:-translate-y-1 hover:border-[#dfc4bd] hover:shadow-[0_18px_48px_rgba(70,44,37,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b77d75] sm:p-8"
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="rounded-full bg-[#fbf1ef] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a66e68]">
                    Story {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-lg text-[#bd9189] transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </div>

                <h3 className="font-serif text-2xl leading-snug text-[#352824] transition-colors group-hover:text-[#9b625c]">
                  {post.title}
                </h3>
                <p className="mt-4 line-clamp-3 flex-1 text-sm leading-7 text-[#76645e]">
                  {post.content}
                </p>

                <div className="mt-8 border-t border-[#f0e8e3] pt-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#a66e68]">
                  Read story
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
};
