"use client";

import { useState } from "react";
import { Send, MoreVertical } from "lucide-react";
import { Avatar, Card, Button } from "@/components/ui";

interface Message {
  id: string;
  sender: string;
  content: string;
  time: string;
  isOwn: boolean;
}

interface Chat {
  id: string;
  user: string;
  lastMessage: string;
  time: string;
  unread: number;
  messages: Message[];
}

const chats: Chat[] = [
  {
    id: "c1",
    user: "Alex Chen",
    lastMessage: "Sure, see you at the pickup point!",
    time: "2:30 PM",
    unread: 2,
    messages: [
      { id: "m1", sender: "Alex Chen", content: "Hi! I'm interested in your ride to LA", time: "2:00 PM", isOwn: false },
      { id: "m2", sender: "me", content: "Great! How many seats do you need?", time: "2:15 PM", isOwn: true },
      { id: "m3", sender: "Alex Chen", content: "Just 1 seat for me", time: "2:20 PM", isOwn: false },
      { id: "m4", sender: "me", content: "Perfect. Can you confirm pickup at 8 AM?", time: "2:25 PM", isOwn: true },
      { id: "m5", sender: "Alex Chen", content: "Sure, see you at the pickup point!", time: "2:30 PM", isOwn: false },
    ],
  },
  {
    id: "c2",
    user: "Sarah Miller",
    lastMessage: "Thanks for the ride!",
    time: "Yesterday",
    unread: 0,
    messages: [
      { id: "m1", sender: "Sarah Miller", content: "Is the ride still available?", time: "Yesterday", isOwn: false },
      { id: "m2", sender: "me", content: "Yes! Where would you like to be picked up?", time: "Yesterday", isOwn: true },
      { id: "m3", sender: "Sarah Miller", content: "Thanks for the ride!", time: "Yesterday", isOwn: false },
    ],
  },
  {
    id: "c3",
    user: "James Wilson",
    lastMessage: "Can we meet at 7:30 instead?",
    time: "Yesterday",
    unread: 0,
    messages: [
      { id: "m1", sender: "James Wilson", content: "Can we meet at 7:30 instead?", time: "Yesterday", isOwn: false },
    ],
  },
];

export default function ChatPage() {
  const [activeChat, setActiveChat] = useState(chats[0]);
  const [newMessage, setNewMessage] = useState("");

  const handleSend = () => {
    if (!newMessage.trim()) return;
    const msg: Message = {
      id: `m${Date.now()}`,
      sender: "me",
      content: newMessage,
      time: "Now",
      isOwn: true,
    };
    activeChat.messages.push(msg);
    setNewMessage("");
  };

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <div className="max-w-6xl mx-auto h-[calc(100vh-64px)] flex">
        <div className="w-full md:w-80 border-r border-[var(--border)] bg-[var(--surface)]">
          <div className="p-4 border-b border-[var(--border)]">
            <h2 className="text-xl font-bold text-[var(--foreground)]">Messages</h2>
          </div>
          <div className="overflow-y-auto h-[calc(100vh-130px)]">
            {chats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => setActiveChat(chat)}
                className={`w-full p-4 flex items-center gap-3 hover:bg-[var(--background)] transition-colors text-left ${
                  activeChat.id === chat.id ? "bg-[var(--background)]" : ""
                }`}
              >
                <Avatar name={chat.user} size="md" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[var(--foreground)]">
                      {chat.user}
                    </span>
                    <span className="text-xs text-[var(--foreground-muted)]">
                      {chat.time}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--foreground-muted)] truncate">
                    {chat.lastMessage}
                  </p>
                </div>
                {chat.unread > 0 && (
                  <span className="w-5 h-5 rounded-full bg-[var(--primary)] text-white text-xs flex items-center justify-center">
                    {chat.unread}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="hidden md:flex flex-1 flex-col">
          <div className="p-4 border-b border-[var(--border)] flex items-center justify-between bg-[var(--surface)]">
            <div className="flex items-center gap-3">
              <Avatar name={activeChat.user} size="md" />
              <div>
                <div className="font-semibold text-[var(--foreground)]">
                  {activeChat.user}
                </div>
                <div className="text-sm text-[var(--foreground-muted)]">
                  Ride to Los Angeles
                </div>
              </div>
            </div>
            <button className="p-2 rounded-lg hover:bg-[var(--border)]">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {activeChat.messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.isOwn ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[70%] p-3 rounded-2xl ${
                    msg.isOwn
                      ? "bg-[var(--primary)] text-white rounded-br-md"
                      : "bg-[var(--surface)] border border-[var(--border)] rounded-bl-md"
                  }`}
                >
                  <p>{msg.content}</p>
                  <p
                    className={`text-xs mt-1 ${
                      msg.isOwn ? "text-white/70" : "text-[var(--foreground-muted)]"
                    }`}
                  >
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-[var(--border)] bg-[var(--surface)]">
            <div className="flex gap-3">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                placeholder="Type a message..."
                className="flex-1 px-4 py-3 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
              />
              <Button onClick={handleSend}>
                <Send className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}