"use client";

import axios from "axios";
import React, { useState } from "react";

interface Comment {
    userId: any;
    username: string;
    text: string;
}

interface UserPostProps {
    postId: string;
    content: string;
    image?: string;
    likes: number;
    comments: Comment[];
    onDeleted?: (postId: string) => void; // optional callback to update UI
}

const MyPostCard: React.FC<UserPostProps> = ({
    postId,
    content,
    image,
    likes,
    comments,
    onDeleted,
}) => {

    const [open, setOpen] = useState(false)

    const deletePost = async () => {
        try {
            const token = localStorage.getItem("token")
            const res = await axios.delete(`https://foreever-backend.onrender.com/delete/${postId}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            alert(res.data.message);

            if (onDeleted) {
                onDeleted(postId);
            }
        } catch (error: any) {
            if (error.response) {
                alert(`Error: ${error.response.data.message}`);
            } else {
                alert("Something went wrong");
            }
        }
    };

    return (
        <div className="bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden mb-6">

            {/* Content */}
            <div className="p-5">
                <p className="text-slate-700 text-base whitespace-pre-wrap">
                    {content}
                </p>
            </div>

            {/* Image */}
            {image && (
                <img
                    src={image}
                    alt="Post"
                    className="w-full h-64 md:h-96 object-cover"
                />
            )}

            {/* Actions */}
            <div className="px-5 py-4">

                <div className="flex items-center justify-between">

                    <div className="flex items-center gap-2 text-slate-600">
                        <span className="text-xl">❤️</span>
                        <span className="font-medium">
                            {likes} Likes
                        </span>
                    </div>

                    <button
                        onClick={deletePost}
                        className="
                    bg-red-500
                    hover:bg-red-600
                    text-white
                    px-5
                    py-2
                    rounded-xl
                    transition
                    font-medium
                "
                    >
                        Delete
                    </button>

                </div>

                {/* Comments Count */}
                <div className="mt-4 pb-3 border-b text-sm text-slate-500" onClick={()=>setOpen(!open)}>
                    {comments.length} Comments
                </div>

                {/* Comments */}
                <div className="mt-4 space-y-3">

                    {open && comments.map((comment, index) => (
                        <div
                            key={index}
                            className="bg-slate-50 rounded-2xl p-3"
                        >
                            <p className="font-semibold text-slate-800 text-sm">
                                {comment.userId.username}
                            </p>

                            <p className="text-slate-600 text-sm mt-1">
                                {comment.text}
                            </p>
                        </div>
                    ))}

                </div>

            </div>

        </div>
    );
};

export default MyPostCard;
