"use client";

import { MessageSquare } from "lucide-react";
import { ChatSidebar } from "@/components/chat/chat-sidebar";
import { EmptyState } from "@/components/ui/empty-state";

export default function ChatPage() {
  return (
    <div className="flex h-full">
      <ChatSidebar />
      <div className="flex flex-1 items-center justify-center">
        <EmptyState
          icon={<MessageSquare className="h-12 w-12" />}
          title="Select a chat"
          description="Choose an existing chat session or create a new one to start asking questions."
        />
      </div>
    </div>
  );
}
