"use client";

import { useState, FormEvent } from "react";
import type { ChatMessage } from "@/types";

const SUGGESTED_QUESTIONS = [
  "What projects have you built?",
  "What are you currently learning?",
  "How can I contact you?",
];

const INITIAL_MESSAGE: ChatMessage = {
  role: "assistant",
  content: "Hi, I'm Alex's AI assistant. Ask me about my projects, skills, education, or how to get in touch.",
};

export default function ChatAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMessage: ChatMessage = { role: "user", content: trimmed };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = await response.json();
      const assistantMessage: ChatMessage = {
        role: "assistant",
        content: data.answer as string,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "I couldn't reach the assistant right now. Please try again." },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    sendMessage(input);
  }

  return (
    <div className="rounded-xl border border-gray-200">
      <div className="border-b border-gray-200 px-6 py-4">
        <h3 className="font-semibold text-gray-900">Ask My AI Assistant</h3>
        <p className="text-sm text-gray-600">
          Answers come from a local knowledge base, not an external AI model.
        </p>
      </div>

      <div className="flex h-80 flex-col gap-3 overflow-y-auto px-6 py-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`max-w-[85%] rounded-lg px-4 py-2 text-sm leading-relaxed ${
              message.role === "user"
                ? "ml-auto bg-accent text-white"
                : "mr-auto bg-gray-100 text-gray-900"
            }`}
          >
            {message.content}
          </div>
        ))}
        {isLoading && (
          <div className="mr-auto max-w-[85%] rounded-lg bg-gray-100 px-4 py-2 text-sm text-gray-500">
            Thinking...
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2 px-6 pb-3">
        {SUGGESTED_QUESTIONS.map((question) => (
          <button
            key={question}
            type="button"
            onClick={() => sendMessage(question)}
            className="rounded-full border border-gray-300 px-3 py-1 text-xs text-gray-700 transition-colors hover:border-accent hover:text-accent"
          >
            {question}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex gap-3 border-t border-gray-200 px-6 py-4">
        <input
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask a question about me..."
          className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-accent"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-dark disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </div>
  );
}
