"use client";

import { useEffect, useRef } from "react";
import { User, Bot } from "lucide-react";
import { useChatMessages } from "@/hooks/use-chat";
import { Spinner } from "@/components/ui/spinner";
import { SourceCitation } from "./source-citation";

export function MessageList({ sessionId }: { sessionId: string }) {
  const { data, isLoading } = useChatMessages(sessionId);
  const bottomRef = useRef<HTMLDivElement>(null);

  const messages = data?.data ?? [];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <Spinner className="h-6 w-6 text-blue-600" />
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <div className="text-center">
          <Bot className="mx-auto mb-3 h-12 w-12 text-gray-300" />
          <p className="text-sm text-gray-500">
            Ask a question about your uploaded data.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-6 py-4">
      <div className="mx-auto max-w-3xl space-y-6">
        {messages.map((msg) => (
          <div key={msg.id} className="flex gap-3">
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                msg.role === "user" ? "bg-blue-100" : "bg-gray-100"
              }`}
            >
              {msg.role === "user" ? (
                <User className="h-4 w-4 text-blue-600" />
              ) : (
                <Bot className="h-4 w-4 text-gray-600" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="mb-1 text-xs font-medium text-gray-500">
                {msg.role === "user" ? "You" : "VectorVault"}
              </p>
              <div className="prose prose-sm max-w-none text-gray-800 whitespace-pre-wrap">
                {msg.content}
              </div>
              {msg.sources && msg.sources.length > 0 && (
                <div className="mt-3 space-y-2">
                  <p className="text-xs font-medium text-gray-500">Sources:</p>
                  {msg.sources.map((source, i) => (
                    <SourceCitation key={i} source={source} />
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
