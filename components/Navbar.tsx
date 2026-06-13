"use client";

import Link from "next/link";
import { useSelector } from "react-redux";
import { useState } from "react";
import {
  Home,
  FileText,
  Menu,
  X,
} from "lucide-react";
import { setUser } from "@/app/store";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const user = useSelector((state: any) => state.user.user);
  const [open, setOpen] = useState(false);
  const router = useRouter()

  const logout = () => {
    localStorage.removeItem("token");
    setUser({})
  }

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4">

        <div className="h-16 flex items-center justify-between">

          <Link
            href="/"
            className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"
          >
            Forever
          </Link>

          <nav className="hidden md:flex items-center gap-2">

            <Link
              href="/"
              className="p-3 rounded-xl hover:bg-slate-100 transition"
            >
              <Home size={22} />
            </Link>

            <Link
              href="/Posts"
              className="p-3 rounded-xl hover:bg-slate-100 transition"
            >
              <FileText size={22} />
            </Link>

            {!user || Object.keys(user).length == 0 ? (
              <>
                <Link
                  href="/Signin"
                  className="px-4 py-2 rounded-xl hover:bg-slate-100 transition"
                >
                  Sign In
                </Link>

                <Link
                  href="/SignUp"
                  className="bg-indigo-600 text-white px-5 py-2 rounded-xl hover:bg-indigo-700 transition"
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/MyPost"
                  className="px-4 py-2 rounded-xl hover:bg-slate-100 transition"
                >
                  My Posts
                </Link>

                <div className="relative">
                  <button onClick={() => setOpen(!open)}>
                    <img
                      src={user.profilePic}
                      alt={user.username}
                      className="w-11 h-11 rounded-full border-2 border-indigo-500 object-cover hover:scale-105 transition"
                    />
                  </button>

                  {open && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-slate-200">
                      <Link
                        href="/Profile"
                        className="block px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-t-xl"
                      >
                        <div className="flex gap-2">
                          <img
                            src={user.profilePic}
                            alt={user.username}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                          <div>
                            <div className="text-indigo-700 font-bold">{user?.username}</div>
                            <div className="text-[12px]">{user?.email}</div>
                          </div>
                          
                        </div>
                      </Link>
                      <button
                        onClick={logout}
                        className="w-full text-left px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-b-xl"
                      >
                        🚪 Logout
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}
          </nav>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-100"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {open && (
          <div className="md:hidden border-t border-slate-200 py-4">

            <div className="flex flex-col gap-2">

              <Link
                href="/"
                className="px-4 py-3 rounded-xl hover:bg-slate-100"
              >
                Home
              </Link>

              <Link
                href="/Posts"
                className="px-4 py-3 rounded-xl hover:bg-slate-100"
              >
                Posts
              </Link>

              {!user || Object.keys(user).length === 0 ? (
                <>
                  <Link
                    href="/Signin"
                    className="px-4 py-3 rounded-xl hover:bg-slate-100"
                  >
                    Sign In
                  </Link>

                  <Link
                    href="/SignUp"
                    className="px-4 py-3 rounded-xl bg-indigo-600 text-white"
                  >
                    Sign Up
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    href="/MyPost"
                    className="px-4 py-3 rounded-xl hover:bg-slate-100"
                  >
                    My Posts
                  </Link>

                  <Link
                    href="/Profile"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-100"
                  >
                    <img
                      src={user.profilePic}
                      alt={user.username}
                      className="w-10 h-10 rounded-full object-cover"
                    />

                    <span>{user.username}</span>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}