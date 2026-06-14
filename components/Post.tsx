"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useSelector } from "react-redux";

interface Comment {
    id: string;
    userId: { username?: string; profilePic?: string };
    text: string;
    createdAt: string;
}

interface PostProps {
    author: string;
    profilePic?: string;
    postId: string;
    userId: string | { _id: string; username?: string; profilePic?: string };
    content: string;
    image?: string;
    likes: number;
    comments: Comment[];
    createdAt?: any;
}

const Post: React.FC<PostProps> = ({
    author,
    profilePic,
    postId,
    userId,
    content,
    image,
    likes,
    comments,
    createdAt,
}) => {
    const router = useRouter();
    const userIdString = typeof userId === "string" ? userId : userId._id;

    const [newComment, setNewComment] = useState("");
    const [commentList, setCommentList] = useState<Comment[]>(comments);
    const [open, setOpen] = useState(false);
    const selector = useSelector((state: any) => state.user.user)
    const [likecount, setLikeCount] = useState(likes)

    const handleUserClick = () => {
        router.push(`/UserPost/${userIdString}`);
    };

    const likePost = async () => {
        const token = localStorage.getItem("token");
        const res = await axios.put(
            `https://foreever-backend.onrender.com/post/like/${postId}`,
            {},
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );
        console.log(res.data.length)
        setLikeCount(res.data.length);
    };

    const addComment = async () => {
        if (!newComment.trim()) return;
        const token = localStorage.getItem("token");

        try {
            const res = await axios.post(
                `https://foreever-backend.onrender.com/post/comment/${postId}`,
                { message: newComment },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            alert("res" + JSON.stringify(res.data))
            setCommentList(res.data.comments);
            setNewComment("");
        } catch (error) {
            console.error("Error adding comment:", error);
        }
    };

    return (
        <div className="bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden mb-8">

            {/* Header */}
            <div className="flex items-center justify-between p-6">
                <div
                    className="flex items-center gap-4 cursor-pointer"
                    onClick={handleUserClick}
                >
                    {profilePic ? (
                        <img
                            src={profilePic}
                            alt={author}
                            className="w-14 h-14 rounded-full object-cover"
                        />
                    ) : (
                        <div className="w-14 h-14 rounded-full bg-indigo-100 flex items-center justify-center font-bold text-indigo-600 text-lg">
                            {(author?.charAt(0)?.toUpperCase()) || "U"}
                        </div>
                    )}

                    <div>
                        <h3 className="font-semibold text-lg text-slate-900">
                            {author}
                        </h3>

                        <p className="text-sm text-slate-500">
                            {new Date(createdAt).toLocaleString()}
                        </p>
                    </div>
                </div>

                <button className="text-2xl text-slate-500 hover:text-slate-700">
                    ⋮
                </button>
            </div>

            {/* Content */}
            <div className="px-6">
                <p className="text-slate-700 text-base mb-5 whitespace-pre-wrap">
                    {content}
                </p>
            </div>

            {/* Image */}
            {image && (
                <div className="px-6">
                    <img
                        src={image}
                        alt="Post"
                        className="
                    w-full
                    rounded-3xl
                    object-cover
                    h-64
                    md:h-80
                    lg:h-[500px]
                "
                    />
                </div>
            )}

            {/* Stats */}
            <div className="flex justify-between items-center px-6 py-4 mt-2 text-slate-500 border-b">
                <span className="font-medium">
                    ❤️ {likecount} Likes
                </span>

                <span
                    onClick={() => setOpen(!open)}
                    className="cursor-pointer hover:text-indigo-600"
                >
                    💬 {commentList.length} Comments
                </span>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 px-4 py-2">
                <button
                    onClick={likePost}
                    className="py-3 rounded-xl hover:bg-slate-100 transition"
                >
                    ❤️ Like
                </button>

                <button
                    onClick={() => setOpen(!open)}
                    className="py-3 rounded-xl hover:bg-slate-100 transition"
                >
                    💬 Comment
                </button>
            </div>

            {/* Comment Section */}
            {open && (
                <div className="p-6 border-t bg-slate-50">
                    <div className="flex gap-3 mb-4">
                        <input
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            placeholder="Write a comment..."
                            className="flex-1 border rounded-xl px-4 py-3"
                        />

                        <button
                            onClick={addComment}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 rounded-xl"
                        >
                            Post
                        </button>
                    </div>

                    <div className="space-y-3">
                        {commentList.map((comment) => (
                            <div
                                key={comment.id}
                                className="bg-white rounded-2xl p-4 shadow-sm"
                            >
                                <p className="font-semibold text-sm">
                                    {comment.userId?.username || "User"}
                                </p>

                                <p className="text-slate-600 mt-1">
                                    {comment.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Post;
