"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { useSendMessage } from "@/hooks/use-chat";
import { Spinner } from "@/components/ui/spinner";

export function MessageInput({ sessionId }: { sessionId: string }) {
  const [content, setContent] = useState("");
  const sendMessage = useSendMessage(sessionId);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = content.trim();
    if (!trimmed || sendMessage.isPending) return;

    sendMessage.mutate(trimmed, {
      onSuccess: () => setContent(""),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border-t border-gray-200 bg-white px-6 py-4"
    >
      <div className="mx-auto flex max-w-3xl items-center gap-3">
        <input
          type="text"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Ask a question about your data..."
          disabled={sendMessage.isPending}
          className="flex-1 rounded-xl border border-gray-300 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:bg-gray-50"
        />
        <button
          type="submit"
          disabled={!content.trim() || sendMessage.isPending}
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white transition-colors hover:bg-blue-700 disabled:bg-blue-300"
        >
          {sendMessage.isPending ? (
            <Spinner className="h-4 w-4" />
          ) : (
            <Send className="h-4 w-4" />
          )}
        </button>
      </div>
      {sendMessage.isError && (
        <p className="mx-auto mt-2 max-w-3xl text-xs text-red-600">
          {sendMessage.error.message}
        </p>
      )}
    </form>
  );
}
