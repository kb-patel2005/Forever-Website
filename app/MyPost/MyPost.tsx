// pages/userPost.tsx
"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import MyPostCard from "./MyPostCard";

interface Comment {
  userId: any;
  username: string;
  text: string;
}

interface Post {
  _id: string;
  username: string;
  profilePic?: string;
  content: string;
  image?: string;
  likes: any;
  comments: Comment[];
}

export default function MyPost() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [newPost, setNewPost] = useState({ content: "", image: "" });

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get("https://foreever-backend.onrender.com/post/userPost", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPosts(res.data);
        console.log(posts)
      } catch (error) {
        console.error("Error fetching posts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "https://foreever-backend.onrender.com/post/",
        newPost,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setPosts((prev) => [res.data, ...prev]);
      setNewPost({ content: "", image: "" });
      setShowForm(false);
    } catch (error) {
      console.error("Error creating post:", error);
    }
  };

  if (loading) return <p className="text-center mt-10">Loading posts...</p>;

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <div className="flex justify-between m-6">
        <div className="text-2xl">My Posts 📣</div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg shadow hover:bg-indigo-700 transition"
        >
          {showForm ? "Cancel" : "Create Post"}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleCreatePost}
          className="bg-white rounded-lg shadow-md p-4 mb-6"
        >
          <textarea
            name="content"
            value={newPost.content}
            onChange={(e) =>
              setNewPost((prev) => ({ ...prev, content: e.target.value }))
            }
            placeholder="What's on your mind?"
            className="w-full border rounded-lg p-2 mb-3"
            required
          />
          <input
            type="url"
            name="image"
            value={newPost.image}
            onChange={(e) =>
              setNewPost((prev) => ({ ...prev, image: e.target.value }))
            }
            placeholder="Image URL (optional)"
            className="w-full border rounded-lg p-2 mb-3"
          />
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
          >
            Post
          </button>
        </form>
      )}

      {posts?.length > 0 ? (
        posts.map((post) => (
          <MyPostCard
            key={post._id}
            postId={post._id}
            content={post.content}
            image={post.image}
            likes={post.likes.length}
            comments={post.comments}
            onDeleted={(id) => setPosts(posts.filter(p => p._id !== id))}
          />

        ))
      ) : (
        <p className="text-center text-gray-600">No posts found.</p>
      )}
    </div>
  );
}
