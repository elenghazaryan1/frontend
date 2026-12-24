import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { api } from "../api/axios";
import type { Post } from "../types";

type PostFormData = {
  title: string;
  content: string;
};

export const AddPost = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PostFormData>();

  const onSubmit = async (data: PostFormData) => {
    try {
      const response = await api.post<Post>("/posts", data);
      navigate(`/posts/${response.data.id}`);
    } catch {
      alert("Failed to create post.Please try again.");
    }
  };

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#fffdfb] px-4 py-12 text-[#352824] sm:px-6 sm:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#f8e6e2]/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-[#f5eee7]/80 blur-3xl"
      />

      <div className="relative mx-auto max-w-2xl">
        <div className="mb-8 text-center sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#a66e68]">
            Your next story starts here
          </p>
          <h1 className="mt-4 font-serif text-4xl tracking-tight text-[#352824] sm:text-5xl">
            Create a Story
          </h1>
          <p className="mt-4 text-base leading-7 text-[#76645e]">
            Share your thoughts with the world.
          </p>
        </div>

        <section className="rounded-3xl border border-[#eee3dd] bg-white p-6 shadow-[0_14px_48px_rgba(70,44,37,0.08)] sm:p-10">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label
                htmlFor="title"
                className="mb-2 block text-sm font-semibold text-[#51413b]"
              >
                Title
              </label>
              <input
                id="title"
                {...register("title", {
                  required: "Title is required",
                  validate: (value) =>
                    value.trim().length > 0 || "Title must not be blank",
                })}
                className="w-full rounded-xl border border-[#eaded8] bg-[#fffdfb] px-4 py-3.5 text-[#352824] placeholder:text-[#b4a39c] transition duration-200 focus:border-[#c88a81] focus:outline-none focus:ring-4 focus:ring-[#f7e5e2]"
                placeholder="Give your story a title"
              />
              {errors.title && (
                <p className="mt-2 text-sm text-red-500" role="alert">
                  {errors.title.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="content"
                className="mb-2 block text-sm font-semibold text-[#51413b]"
              >
                Your story
              </label>
              <textarea
                id="content"
                {...register("content", {
                  required: "Content is required",
                  validate: (value) =>
                    value.trim().length > 0 || "Content must not be blank",
                })}
                className="min-h-52 w-full resize-y rounded-xl border border-[#eaded8] bg-[#fffdfb] px-4 py-3.5 leading-7 text-[#352824] placeholder:text-[#b4a39c] transition duration-200 focus:border-[#c88a81] focus:outline-none focus:ring-4 focus:ring-[#f7e5e2]"
                placeholder="Start writing what's on your mind..."
              />
              {errors.content && (
                <p className="mt-2 text-sm text-red-500" role="alert">
                  {errors.content.message}
                </p>
              )}
            </div>

            <div className="border-t border-[#f0e8e3] pt-5">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-pink-500 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-pink-600 hover:shadow-md disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {isSubmitting ? "Saving..." : "Create Story"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
};
