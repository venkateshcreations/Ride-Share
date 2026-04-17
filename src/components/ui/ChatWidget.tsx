"use client";

import { useState, useEffect, useRef } from "react";
import { MessageCircle, X, Send, Bot, User, Loader2 } from "lucide-react";

interface Message {
  id: number;
  text: string;
  sender: "user" | "agent";
  timestamp: Date;
}

const autoReplies: Record<string, string> = {
  default: "Thanks for reaching out! I'm here to help. You can ask me about:\n\n• Finding a ride\n• Offering a ride\n• Payment & pricing\n• Safety features\n• Account help\n\nHow can I assist you today?",
  ride: "Looking to find a ride? Here's how:\n\n1. Enter your departure city\n2. Enter your destination\n3. Choose your date\n4. Select number of seats needed\n\nBrowse available rides and book your spot!",
  offer: "To offer a ride:\n\n1. Go to /offer page\n2. Fill in your route details\n3. Set your date, time & availability\n4. Set your price per seat\n\nYou can edit or cancel anytime.",
  price: "Pricing is set by drivers to cover gas & maintenance. Average is $15-30 per seat for typical routes. Passengers and drivers arrange payment directly (cash, Venmo, etc.).",
  safety: "Safety is our priority!\n\n✓ All drivers verified\n✓ Real-time tracking\n✓ Rating system\n✓ 24/7 support\n\nCheck /safety for full details.",
  account: "For account issues, visit /help or email support@rideshare.com. You can also reset your password on the /login page.",
  cancel: "To cancel a ride:\n\n1. Go to your dashboard\n2. Find the ride\n3. Click cancel\n\nTry to cancel 24h before departure. Contact your ride partner directly.",
  contact: "Contact us:\n\n• Email: support@rideshare.com\n• Phone: 1-800-RIDE-SHARE\n• /contact page for more options",
  hi: "Hello! I'm your RideShare+ assistant. How can I help you today?",
  hello: "Hey there! Ready to help you find or offer a ride. What do you need?",
  thanks: "You're welcome! Anything else I can help with?",
 bye: "Goodbye! Safe travels! See you on the road 😊",
};

function getReply(message: string): string {
  const lower = message.toLowerCase();
  
  if (lower.includes("find") || lower.includes("search") || lower.includes("ride")) return autoReplies.ride;
  if (lower.includes("offer") || lower.includes("drive") || lower.includes("provide")) return autoReplies.offer;
  if (lower.includes("price") || lower.includes("cost") || lower.includes("pay") || lower.includes("money")) return autoReplies.price;
  if (lower.includes("safety") || lower.includes("safe") || lower.includes("verify")) return autoReplies.safety;
  if (lower.includes("account") || lower.includes("login") || lower.includes("password")) return autoReplies.account;
  if (lower.includes("cancel") || lower.includes("cancel")) return autoReplies.cancel;
  if (lower.includes("contact") || lower.includes("email") || lower.includes("phone")) return autoReplies.contact;
  if (lower.includes("hi") || lower.includes("hello") || lower.includes("hey")) return autoReplies.hi;
  if (lower.includes("thanks") || lower.includes("thank")) return autoReplies.thanks;
  if (lower.includes("bye") || lower.includes("goodbye") || lower.includes("cya")) return autoReplies.bye;
  
  return autoReplies.default;
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEnd = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setIsTyping(true);
      setTimeout(() => {
        setMessages([
          {
            id: 1,
            text: "Hi! I'm RideShare+ Assistant 🤖\n\nHow can I help you today?",
            sender: "agent",
            timestamp: new Date(),
          },
        ]);
        setIsTyping(false);
      }, 1000);
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEnd.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: input,
      sender: "user",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    const userInput = input;
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const reply: Message = {
        id: messages.length + 2,
        text: getReply(userInput),
        sender: "agent",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, reply]);
      setIsTyping(false);
    }, 1200);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-[var(--primary)] text-white shadow-lg hover:bg-[var(--primary-hover)] transition-all flex items-center justify-center z-50"
        aria-label="Open chat"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 md:w-96 h-[500px] bg-[var(--surface)] rounded-2xl shadow-2xl border border-[var(--border)] flex flex-col z-50 overflow-hidden">
          <div className="p-4 bg-[var(--primary)] text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold">RideShare+ Support</h3>
                <p className="text-sm text-white/80">AI Assistant • Online</p>
              </div>
            </div>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                    msg.sender === "user"
                      ? "bg-[var(--primary)] text-white"
                      : "bg-[var(--background)] text-[var(--foreground)]"
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {msg.sender === "agent" && (
                      <Bot className="w-4 h-4 mt-1 text-[var(--primary)] flex-shrink-0" />
                    )}
                    {msg.sender === "user" && (
                      <User className="w-4 h-4 mt-1 text-white/80 flex-shrink-0" />
                    )}
                    <p className="text-sm whitespace-pre-line">{msg.text}</p>
                  </div>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-[var(--background)] rounded-2xl px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Bot className="w-4 h-4 text-[var(--primary)]" />
                    <Loader2 className="w-4 h-4 animate-spin text-[var(--primary)]" />
                    <span className="text-sm text-[var(--foreground-muted)]">Typing...</span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEnd} />
          </div>

          <div className="p-4 border-t border-[var(--border)]">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type a message..."
                className="flex-1 px-4 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)] focus:outline-none focus:border-[var(--primary)]"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className="p-2 rounded-xl bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}