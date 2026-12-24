import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { api } from "../api/axios";
import type { Post, Comment } from "../types";

type CommentFormData = {
  username: string;
  text: string;
};

export const PostDetails = () => {
  const { id } = useParams();

  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [commentError, setCommentError] = useState("");
  const [isCommentFormOpen, setIsCommentFormOpen] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CommentFormData>();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [postResponse, commentsResponse] = await Promise.all([
          api.get<Post>(`/posts/${id}`),
          api.get<Comment[]>(`/comments?postId=${id}`),
        ]);

        setPost(postResponse.data);
        setComments(commentsResponse.data);
      } catch {
        setError("Failed to load post");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const onSubmit = async (data: CommentFormData) => {
    setCommentError("");

    if (!id) {
      setCommentError("Unable to add comment because the post ID is missing.");
      return;
    }

    try {
      const response = await api.post<Comment>("/comments", {
        postId: id,
        username: data.username,
        text: data.text,
      });

      setComments((currentComments) => [...currentComments, response.data]);
      reset();
      setIsCommentFormOpen(false);
    } catch {
      setCommentError("Failed to add comment. Please try again.");
    }
  };

  const cancelComment = () => {
    reset();
    setCommentError("");
    setIsCommentFormOpen(false);
  };

  if (loading) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  if (error || !post) {
    return (
      <p className="text-center mt-10 text-red-500">
        {error || "Post not found"}
      </p>
    );
  }

  return (
    <main className="max-w-3xl mx-auto p-6">
      <Link to="/" className="text-pink-600 hover:underline">
        ← Back to Home
      </Link>

      <article className="mt-6 border rounded-xl p-6">
        <h1 className="text-3xl font-bold">{post.title}</h1>
        <p className="mt-4 text-gray-700"> {post.content}</p>
      </article>

      <section className="mt-8">
        <h2 className="mb-4 flex items-center gap-3 text-2xl font-bold">
          Comments
          <span className="rounded-full bg-pink-100 px-2.5 py-1 text-sm font-semibold text-pink-700">
            {comments.length}
          </span>
        </h2>

        {comments.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#eaded8] bg-[#fffaf8] px-5 py-4">
            <p className="font-medium text-[#51413b]">No comments yet</p>
            <p className="mt-1 text-sm text-[#8b7770]">
              Be the first to share a thought.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {comments.map((comment) => (
              <article
                key={comment.id}
                className="flex items-start gap-3 rounded-2xl border border-[#f0e5df] bg-white p-4 shadow-[0_4px_18px_rgba(70,44,37,0.05)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_9px_24px_rgba(70,44,37,0.09)] sm:p-5"
              >
                <div
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f8e6e2] text-sm font-semibold text-[#a66e68] ring-4 ring-[#fff9f7]"
                >
                  {comment.username.trim().charAt(0).toUpperCase() || "?"}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="break-words font-semibold text-[#40332e]">
                    {comment.username}
                  </h3>
                  <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-6 text-[#76645e]">
                    {comment.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}

        {!isCommentFormOpen && (
          <button
            type="button"
            aria-expanded={isCommentFormOpen}
            aria-controls="comment-form-panel"
            onClick={() => setIsCommentFormOpen(true)}
            className="mt-6 rounded-full border border-pink-200 px-4 py-2 text-sm font-medium text-pink-700 transition-colors hover:bg-pink-50"
          >
            Add a comment
          </button>
        )}

        <div
          id="comment-form-panel"
          aria-hidden={!isCommentFormOpen}
          inert={!isCommentFormOpen}
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
            isCommentFormOpen
              ? "mt-4 grid-rows-[1fr] opacity-100"
              : "mt-0 grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="min-h-0 overflow-hidden">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-3 rounded-2xl border border-pink-100 bg-pink-50/40 p-4"
            >
              <div>
                <label
                  htmlFor="username"
                  className="mb-1.5 block text-sm font-medium"
                >
                  Username
                </label>
                <input
                  id="username"
                  {...register("username", {
                    required: "Username is required",
                    validate: (value) =>
                      value.trim().length > 0 || "Username is required",
                  })}
                  className="w-full rounded-lg border border-pink-100 bg-white p-2.5 text-sm focus:border-pink-300 focus:outline-none"
                  placeholder="Enter your username"
                />
                {errors.username && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.username.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="comment"
                  className="mb-1.5 block text-sm font-medium"
                >
                  Comment
                </label>
                <textarea
                  id="comment"
                  {...register("text", {
                    required: "Comment is required",
                    validate: (value) =>
                      value.trim().length > 0 || "Comment is required",
                  })}
                  className="min-h-24 w-full rounded-lg border border-pink-100 bg-white p-2.5 text-sm focus:border-pink-300 focus:outline-none"
                  placeholder="Write your comment..."
                />
                {errors.text && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.text.message}
                  </p>
                )}
              </div>

              {commentError && (
                <p className="text-sm text-red-500" role="alert">
                  {commentError}
                </p>
              )}

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="rounded-lg bg-pink-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-pink-600 disabled:opacity-50"
                >
                  {isSubmitting ? "Submitting..." : "Add Comment"}
                </button>
                <button
                  type="button"
                  onClick={cancelComment}
                  disabled={isSubmitting}
                  className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-white disabled:opacity-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};
