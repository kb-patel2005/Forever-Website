"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import UserPost from "@/components/UserPost";
import Follower from "./Follower";
import { useSelector } from "react-redux";
import MessageWindow from "@/components/MessageWindow";

interface FollowerType {
    _id: string;
    username: string;
    profilePic?: string;
}

interface User {
    username: string;
    profilePic: string;
    bio?: string;
    followers?: FollowerType[];
    following?: FollowerType[];
    email: string;
    posts?: Post[];
}

interface Comment {
    userId: { username: string; profilePic: string };
    text: string;
    createdAt: string;
}

interface Post {
    _id: string;
    userId: User;
    content: string;
    image?: string;
    likes: User[];
    comments: Comment[];
    createdAt: any;
}

interface UserPostsClientProps {
    id: string;
}

export default function UserPostsClient({ id }: UserPostsClientProps) {
    const [posts, setPosts] = useState<Post[]>([]);
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [tabvalue, setTabValue] = useState("userPost");
    const [followers, setFollower] = useState<FollowerType[]>([]);
    const [following, setFollowing] = useState<FollowerType[]>([]);
    const selector = useSelector((state: any) => state.user.user);
    const [isFollowed, setIsFollowed] = useState(false);

    const handleFollowToggle = async () => {
        const token = localStorage.getItem("token");
        if (!token || !selector?._id) {
            alert("Please sign in to follow users.");
            return;
        }

        try {
            const endpoint = isFollowed
                ? `https://foreever-backend.onrender.com/user/unfollow/${id}`
                : `https://foreever-backend.onrender.com/user/follow/${id}`;
            const res = await axios.put(endpoint, {}, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const updatedFollowers = res.data.followers ??
                (isFollowed
                    ? followers.filter((f) => f._id !== selector._id)
                    : [...followers, { _id: selector._id, username: selector.username, profilePic: selector?.profilePic }]);

            setFollower(updatedFollowers);
            setTabValue("userPost")
            setIsFollowed(Boolean(selector?._id && updatedFollowers.some((f: any) => f._id === selector._id)));
        } catch (error) {
            console.error("Follow toggle failed:", error);
            alert("Something went wrong while updating follow status.");
        }
    }


    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const res = await axios.get(`https://foreever-backend.onrender.com/post/user/${id}`, {
                    params: { page: 1, limit: 5 },
                });

                const fetchedPosts: Post[] = res.data.posts;
                setPosts(fetchedPosts);
            } catch (error) {
                console.error("Error fetching posts:", error);
            } finally {
                setLoading(false);
            }
        };

        const fetchUserDetails = async () => {
            try {
                const res = await axios.get(`https://foreever-backend.onrender.com/user/user/${id}`);
                setUser(res.data);
                console.log(user)
                setFollower(res.data.followers || []);
                setFollowing(res.data.following || []);

            } catch (error) {
                alert("something went wrong");
            }
        };

        if (id) {
            fetchUserDetails();
            fetchPosts();
        }
    }, [id]);

    useEffect(() => {
        const currentUserId = selector?._id;
        setIsFollowed(Boolean(currentUserId && followers.some((follow) => follow._id === currentUserId)));
    }, [followers, selector?._id]);

    if (loading) return <p className="text-center mt-10">Loading posts...</p>;

    return (
        <div className="max-w-[1080px] mx-auto mt-10">
            {user && (<>
                <div className="flex flex-wrap items-center justify-between">
                    <div className="flex items-center gap-4 mb-6">
                        <img
                            src={user.profilePic || "data:image/jpeg;base64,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"}
                            alt={user.username ? user.username.charAt(0) : "U"}
                            onClick={() => setTabValue("userPost")}
                            className="w-16 h-16 rounded-full"
                        />
                        <div>
                            <h2 className="text-xl font-semibold">{user.username}</h2>
                            {user.bio && <p className="text-gray-600">{user.bio}</p>}
                        </div>
                    </div>
                    <div className="flex gap-5">
                        <div className="text-center" onClick={() => setTabValue("follower")}>
                            <div>Followers</div>
                            <div className="text-xl font-bold">{followers?.length}</div>
                        </div>
                        <div className="text-center" onClick={() => setTabValue("following")}>
                            <div>Following</div>
                            <div className="text-xl font-bold">{following?.length}</div>
                        </div>
                    </div>
                </div>

                {selector.email != user.email && (
                    <div className="flex justify-between">
                        <div className="max-w-[200px] cursor-pointer text-center font-bold mx-5 my-3.5 px-5 text-white py-2 rounded-2xl bg-indigo-600" onClick={handleFollowToggle}>
                            {isFollowed ? "Unfollow" : "Follow"}
                        </div>
                        {isFollowed &&
                            <div className="max-w-[200px] cursor-pointer text-center font-bold mx-5 my-3.5 px-5 text-white py-2 rounded-2xl bg-indigo-600" onClick={() => setTabValue("msg")}>
                                Message
                            </div>
                        }
                    </div>)}
                <hr />

            </>
            )}

            {posts.length > 0 && tabvalue === "userPost" && (
                posts.map((post) => (
                    <UserPost
                        key={post._id}
                        username={post.userId.username}
                        profilePic={post.userId.profilePic}
                        content={post.content}
                        image={post.image}
                        likes={post.likes.length}
                        comments={post.comments.map((c, idx) => ({
                            id: idx.toString(),
                            user: c.userId.username,
                            text: c.text,
                        }))}
                        createdAt = {post.createdAt}
                        postId={"post._id"} />
                ))
            )}

            {tabvalue == "follower" && (
                followers.length > 0 ? (
                    followers.map((follower) => (
                        <Follower key={follower._id} follower={follower} />
                    ))
                ) : (
                    <p className="text-center text-gray-600">No followers yet.</p>
                )
            )}

            {tabvalue == "following" && (
                following.length > 0 ? (
                    following.map((followingUser) => (
                        <Follower key={followingUser._id} follower={followingUser} />
                    ))
                ) : (
                    <p className="text-center text-gray-600">not followed any one</p>
                )
            )}

            {tabvalue == "msg" && <MessageWindow senderId={selector?._id} receiverId={id} />}
        </div>
    );
}
