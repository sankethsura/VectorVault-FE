"use client";

import { useRouter, useParams } from "next/navigation";
import { Plus, MessageSquare, Trash2 } from "lucide-react";
import { useChatSessions, useCreateSession, useDeleteSession } from "@/hooks/use-chat";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

export function ChatSidebar() {
  const router = useRouter();
  const params = useParams();
  const activeId = params?.sessionId as string | undefined;

  const { data, isLoading } = useChatSessions();
  const createSession = useCreateSession();
  const deleteSession = useDeleteSession();

  const sessions = data?.data ?? [];

  const handleCreate = async () => {
    const session = await createSession.mutateAsync();
    router.push(`/dashboard/chat/${session.id}`);
  };

  return (
    <div className="flex h-full w-72 flex-col border-r border-gray-200 bg-gray-50">
      <div className="border-b border-gray-200 p-4">
        <Button onClick={handleCreate} className="w-full gap-2" disabled={createSession.isPending}>
          <Plus className="h-4 w-4" />
          New Chat
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {isLoading ? (
          <div className="flex justify-center py-8">
            <Spinner />
          </div>
        ) : sessions.length === 0 ? (
          <p className="py-8 text-center text-sm text-gray-500">No chat sessions yet</p>
        ) : (
          <div className="space-y-1">
            {sessions.map((session) => (
              <div
                key={session.id}
                className={`group flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                  activeId === session.id
                    ? "bg-blue-50 text-blue-700"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
                onClick={() => router.push(`/dashboard/chat/${session.id}`)}
              >
                <div className="flex min-w-0 items-center gap-2">
                  <MessageSquare className="h-4 w-4 shrink-0" />
                  <span className="truncate">{session.title}</span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteSession.mutate(session.id);
                  }}
                  className="hidden rounded p-1 hover:bg-gray-200 group-hover:block"
                >
                  <Trash2 className="h-3 w-3 text-red-500" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
