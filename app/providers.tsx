"use client";

import React, { useEffect } from "react";
import { Provider, useDispatch } from "react-redux";
import axios from "axios";
import store, { setUser, setFollowers, setFollowings } from "./store";

interface ProvidersProps {
  children: React.ReactNode;
}

function InnerProviders({ children }: ProvidersProps) {
  const dispatch = useDispatch();

  useEffect(() => {
    const existedtoken = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (!existedtoken) return;

    const fetchUser = async () => {
      try {
        const res = await axios.get("https://foreever-backend.onrender.com/user/", {
          headers: { Authorization: `Bearer ${existedtoken}` },
        });

        const { token, user } = res.data;
        dispatch(setUser({
          _id: user._id,
          username: user.username,
          email: user.email,
          profilePic: user.profilePic,
          bio: user.bio,
        }));
        dispatch(setFollowers(user.followers));
        dispatch(setFollowings(user.following));

        localStorage.setItem("token", token);
      } catch (err) {
        console.error("Failed to fetch current user", err);
        localStorage.removeItem("token");
      }
    };

    fetchUser();
  }, [dispatch]);

  return <>{children}</>;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <Provider store={store}>
      <InnerProviders>{children}</InnerProviders>
    </Provider>
  );
}
