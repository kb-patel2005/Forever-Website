import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { io } from "socket.io-client";

export default function ChatRoom({ senderId, receiverId }: { senderId: string, receiverId: string }) {
    const [messages, setMessages] = useState<{ _id: string; senderId: string; message: string }[]>([]);
    const [input, setInput] = useState("");
    const chatEndRef = useRef<HTMLDivElement | null>(null);

    let roomId = senderId > receiverId ? `${senderId}-${receiverId}` : `${receiverId}-${senderId}`;

    const overToken = localStorage.getItem("token");

    const socket = io("https://foreever-backend.onrender.com", {
        auth: { token: `${overToken}` },
        transports: ["websocket"]
    });

    const fetchChat = async () => {
        const token = localStorage.getItem("token");
        await axios.get(`https://foreever-backend.onrender.com/chat/${roomId}`, {
            headers: { Authorization: `Bearer ${token}` }
        })
        .then(res => setMessages(res.data.messages))
        .catch(err => console.log(err));
    };

    useEffect(() => {
        fetchChat();
        socket.emit("joinRoom", { roomId });
        socket.on("roomMessage", (data) => {
            setMessages((prev) => [...prev, data]);
        });
        return () => {
            socket.off("roomMessage");
        };
    }, [roomId]);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const sendMessage = () => {
        if (input.trim()) {
            socket.emit("roomMessage", { roomId, senderId, receiverId, message: input });
            setInput("");
        }
    };

    return (
        <div>
            <h2 className="text-xl font-bold text-center p-2">Conversation here...</h2>
            <div className="h-[55vh] overflow-auto bg-gradient-to-r from-indigo-600 to-purple-600">
                {messages.map((msg, idx) => (
                    <div
                        key={idx}
                        className={`flex ${senderId == msg.senderId ? "justify-end" : "justify-start"} m-2`}
                    >
                        <div
                            className={`max-w-xs p-1.5 rounded-lg ${senderId == msg.senderId
                                ? "bg-purple-400 text-white text-right"
                                : "bg-indigo-400  shadow-2xl text-white text-left"
                                }`}
                        >
                            <div className="text-[15px]">{msg.message}</div>
                        </div>
                    </div>
                ))}
                <div ref={chatEndRef} />
            </div>
            <div className="w-full bg-gray-400 text-white flex justify-between">
                <input
                    className="w-[100%] m-2 outline-none"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type a message..."
                />
                <button className="text-2xl" onClick={sendMessage}> ⩥ </button>
            </div>
        </div>
    );
}