"use client";

import React, { useState } from "react";
import axios from "axios";

interface Comment {
    id: string;
    user: string;
    text: string;
}

interface UserPostProps {
    username: string;
    profilePic?: string;
    content: string;
    image?: string;
    likes: number;
    comments: Comment[];
    postId: string;
    createdAt: any; // 🔑 needed for comment API
}

const UserPost: React.FC<UserPostProps> = ({
    username,
    profilePic,
    content,
    image,
    likes,
    comments,
    createdAt,
    postId,
}) => {
    const [commentList, setCommentList] = useState<Comment[]>(comments);
    const [newComment, setNewComment] = useState("");
    const [open, setOpen] = useState(false)
    const [likeCount, setLikeCount] = useState(likes)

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

            // backend returns updated post with comments
            setCommentList(
                res.data.comments.map((c: any, idx: number) => ({
                    id: idx.toString(),
                    user: c.userId.username || "User",
                    text: c.text,
                }))
            );
            setNewComment("");
        } catch (error) {
            console.error("Error adding comment:", error);
        }
    };

    const likePost = async () => {
        const token = localStorage.getItem("token");
        try {
            const res = await axios.put(
                `https://foreever-backend.onrender.com/post/like/${postId}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            alert(res.data.length)
            setLikeCount(res.data.length);
        } catch (error) {
            alert("went rong")
        }


    };

    return (
        <div className="bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden mb-8">
            {/* Header */}
            <div className="flex items-center justify-between p-5">
                <div className="flex items-center gap-3">
                    {profilePic ? (
                        <img
                            src={profilePic}
                            alt={username}
                            className="w-12 h-12 rounded-full object-cover border-2 border-indigo-100"
                        />
                    ) : (
                        <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center font-bold text-indigo-600">
                            {username?.charAt(0) || "U"}
                        </div>
                    )}
                    <div>
                        <h2 className="font-semibold text-slate-800">{username}</h2>
                        <p className="text-xs text-slate-500">{new Date(createdAt).toLocaleString()}</p>
                    </div>
                </div>
                <button className="text-slate-500 hover:text-slate-800 text-xl">⋮</button>
            </div>

            {/* Post Content */}
            <div className="px-5 pb-4">
                <p className="text-slate-700 whitespace-pre-wrap">{content}</p>
            </div>

            {/* Image */}
            {image && (
                <div className="px-5">
                    <img
                        src={image}
                        alt="Post"
                        className="w-full rounded-3xl object-cover h-64 md:h-80 lg:h-[450px]"
                    />
                </div>
            )}

            {/* Stats */}
            <div className="flex items-center justify-between px-5 py-4 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                    <span className="text-red-500">❤️</span>
                    <span>{likeCount} Likes</span>
                </div>
                <div>{commentList.length} Comments</div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 border-y">
                <button onClick={likePost} className="py-3 font-medium hover:bg-slate-50 transition">❤️ Like</button>
                <button onClick={() => setOpen(!open)} className="py-3 font-medium hover:bg-slate-50 transition">💬 Comment</button>
            </div>

            {/* Comment Section */}
            {open && (
                <div className="p-5 bg-slate-50">
                    <div className="flex gap-3 mb-5">
                        <input
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            placeholder="Write a comment..."
                            className="flex-1 rounded-xl border border-slate-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                        <button
                            onClick={addComment}
                            className="bg-indigo-600 text-white px-5 rounded-xl hover:bg-indigo-700 transition"
                        >
                            Post
                        </button>
                    </div>

                    {/* Comments */}
                    <div className="space-y-3">
                        {commentList.map((comment) => (
                            <div key={comment.id} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
                                <p className="font-semibold text-slate-800 text-sm mb-1">{comment.user}</p>
                                <p className="text-slate-600 text-sm">{comment.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>

    );
};

export default UserPost;
