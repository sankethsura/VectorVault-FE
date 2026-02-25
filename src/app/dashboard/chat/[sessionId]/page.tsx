"use client";

import { useParams } from "next/navigation";
import { ChatSidebar } from "@/components/chat/chat-sidebar";
import { MessageList } from "@/components/chat/message-list";
import { MessageInput } from "@/components/chat/message-input";

export default function ChatSessionPage() {
  const params = useParams();
  const sessionId = params.sessionId as string;

  return (
    <div className="flex h-full">
      <ChatSidebar />
      <div className="flex flex-1 flex-col">
        <MessageList sessionId={sessionId} />
        <MessageInput sessionId={sessionId} />
      </div>
    </div>
  );
}
