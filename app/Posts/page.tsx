"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import Post from "@/components/Post";

interface Comment {
    id: string;
    userId: { username?: string; profilePic?: string };
    text: string;
    createdAt: string;
}

interface PostType {
    _id: string;
    content: string;
    userId: string | { _id: string; username?: string; profilePic?: string };
    image?: string;
    likes: string[];
    comments: Comment[];
    createdAt: string;
    updatedAt: string;
}

export default function PostsPage() {
    const [posts, setPosts] = useState<PostType[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [totalPages, setTotalPages] = useState(1);
    const [totalPosts, setTotalPosts] = useState(0);

    useEffect(() => {
        const fetchPosts = async () => {
            setLoading(true);
            setError(null);

            try {
                const response = await axios.get(
                    `https://foreever-backend.onrender.com/post/?page=${page}&limit=${limit}`
                );
                const data = response.data;
                const postsData = Array.isArray(data.posts)
                    ? data.posts
                    : Array.isArray(data)
                        ? data
                        : [];

                setPosts(postsData);
                setTotalPages(data.totalPages ?? 1);
                setTotalPosts(data.totalPosts ?? 0);
            } catch (err) {
                console.error("Error loading posts:", err);
                setError("Unable to load posts. Check the backend and try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, [page, limit]);

    if (loading) {
        return <p className="text-center mt-16 text-xl">Loading posts...</p>;
    }

    if (error) {
        return <p className="text-center mt-16 text-red-600">{error}</p>;
    }

    return (
        <div className="max-w-3xl mx-auto mt-10 px-4">
            <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-semibold">All Posts</h1>
                    <p className="text-sm text-gray-500">Showing page {page} of {totalPages} ({totalPosts} posts)</p>
                </div>
            </div>

            {posts.length === 0 ? (
                <p className="text-center text-gray-600">No posts found.</p>
            ) : (
                posts.map((post) => {
                    const author =
                        typeof post.userId === "string"
                            ? post.userId
                            : post.userId.username || "Unknown";

                    return (
                        <Post
                            key={post._id}
                            postId={post._id}
                            author={author}
                            profilePic={
                                typeof post.userId === "string" ? undefined : post.userId.profilePic
                            }
                            userId={post.userId}
                            content={post.content}
                            image={post.image}
                            likes={post.likes?.length}
                            comments={post.comments ?? []}
                            createdAt={post.createdAt}
                        />
                    );
                })
            )}

            <div className="mt-6 flex items-center justify-between gap-3">
                <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((current) => Math.max(1, current - 1))}
                    className="rounded-lg bg-slate-800 px-4 py-2 text-white disabled:cursor-not-allowed disabled:bg-slate-400"
                >
                    Previous
                </button>

                <span className="text-sm text-gray-600">
                    Page {page} of {totalPages}
                </span>

                <button
                    type="button"
                    disabled={page >= totalPages}
                    onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
                    className="rounded-lg bg-slate-800 px-4 py-2 text-white disabled:cursor-not-allowed disabled:bg-slate-400"
                >
                    Next
                </button>
            </div>
        </div>
    );
}
