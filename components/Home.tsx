import Link from "next/link";

export default function Home() {
    return (
        <div className="bg-slate-50">

            <section className="min-h-screen flex items-center">
                <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">

                    <div>
                        <span className="bg-indigo-100 text-indigo-600 px-4 py-2 rounded-full text-sm font-semibold">
                            🚀 New Social Experience
                        </span>

                        <h1 className="text-5xl font-bold mt-6 text-slate-900 leading-tight">
                            Connect,
                            <span className="text-indigo-600"> Share </span>
                            &
                            <span className="text-purple-600"> Chat</span>
                        </h1>

                        <p className="mt-6 text-sm text-slate-600 max-w-xl">
                            Forever helps you stay connected with friends, share
                            moments, discover new people and chat instantly.
                        </p>

                        <div className="flex flex-wrap gap-4 mt-8">
                            <button className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-indigo-700 transition">
                                <Link href="/Posts">Get Started</Link>
                            </button>

                            <button className="border border-slate-300 px-8 py-4 rounded-2xl font-semibold hover:bg-white transition">
                                <Link href="/Signin">Sign in →</Link>

                            </button>
                        </div>

                        <div className="flex gap-10 m-10">
                            <div>
                                <h3 className="text-2xl font-bold">10K+</h3>
                                <p className="text-slate-500">Users</p>
                            </div>

                            <div>
                                <h3 className="text-2xl font-bold">50K+</h3>
                                <p className="text-slate-500">Posts</p>
                            </div>

                            <div>
                                <h3 className="text-2xl font-bold">100K+</h3>
                                <p className="text-slate-500">Messages</p>
                            </div>
                        </div>
                    </div>

                    {/* Right */}
                    <div className="relative">

                        <div className="bg-white rounded-3xl shadow-xl p-4">

                            <div className="flex items-center gap-3 mb-4">
                                <img
                                    src="https://i.pravatar.cc/50"
                                    className="w-12 h-12 rounded-full"
                                    alt=""
                                />

                                <div>
                                    <h4 className="font-semibold">Krish Patel</h4>
                                    <p className="text-sm text-slate-500">
                                        2 minutes ago
                                    </p>
                                </div>
                            </div>

                            <p className="mb-4 text-slate-700">
                                Building my new social media platform 🚀
                            </p>

                            <img
                                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
                                alt=""
                                className="rounded-2xl h-72 w-full object-cover"
                            />

                            <div className="flex justify-between mt-4 text-slate-500">
                                <span>❤️ 248 Likes</span>
                                <span>💬 42 Comments</span>
                            </div>

                        </div>

                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-6">

                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold">
                            Everything You Need
                        </h2>

                        <p className="text-slate-600 mt-4">
                            Modern features designed for social connections.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

                        <div className="bg-white rounded-3xl p-8 shadow">
                            <div className="text-5xl mb-4">📸</div>
                            <h3 className="font-bold text-xl">
                                Share Posts
                            </h3>
                            <p className="text-slate-500 mt-3">
                                Share photos, updates and memories.
                            </p>
                        </div>

                        <div className="bg-white rounded-3xl p-8 shadow">
                            <div className="text-5xl mb-4">👥</div>
                            <h3 className="font-bold text-xl">
                                Follow Users
                            </h3>
                            <p className="text-slate-500 mt-3">
                                Connect with people around the world.
                            </p>
                        </div>

                        <div className="bg-white rounded-3xl p-8 shadow">
                            <div className="text-5xl mb-4">💬</div>
                            <h3 className="font-bold text-xl">
                                Real-Time Chat
                            </h3>
                            <p className="text-slate-500 mt-3">
                                Instant conversations anytime.
                            </p>
                        </div>

                        <div className="bg-white rounded-3xl p-8 shadow">
                            <div className="text-5xl mb-4">🔒</div>
                            <h3 className="font-bold text-xl">
                                Secure Platform
                            </h3>
                            <p className="text-slate-500 mt-3">
                                Your privacy always comes first.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24">
                <div className="max-w-5xl mx-auto px-6">

                    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-[40px] p-16 text-center text-white">

                        <h2 className="text-3xl font-bold">
                            Join Forever Today
                        </h2>

                        <p className="mt-6 text-sm text-indigo-100">
                            Create your profile and start connecting with people.
                        </p>

                        <button className="mt-8 bg-white text-indigo-600 px-8 py-4 rounded-2xl font-bold">
                                <Link href="/SignUp">Create Account</Link>
                            
                        </button>

                    </div>

                </div>
            </section>

            {/* Footer */}
            <footer className="border-t bg-white">
                <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center">

                    <h2 className="font-bold text-2xl text-indigo-600">
                        Forever
                    </h2>

                    <p className="text-slate-500">
                        © 2026 Forever. All rights reserved.
                    </p>

                </div>
            </footer>

        </div>
    );
}
