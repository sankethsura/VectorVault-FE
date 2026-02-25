import apiClient from "@/lib/api-client";
import type { PaginationMeta } from "./documents";

export interface ChatSession {
  id: string;
  title: string;
  message_count: number;
  created_at: string;
}

export interface Source {
  chunk_id: string;
  document_id: string;
  file_name: string;
  text: string;
  score: number;
}

export interface Message {
  id: string;
  session_id: string;
  role: "user" | "assistant";
  content: string;
  sources: Source[];
  created_at: string;
}

export async function createSession(title?: string): Promise<ChatSession> {
  const { data } = await apiClient.post("/chat/sessions", { title: title || "New Chat" });
  return data.data ?? data;
}

export async function listSessions(
  page = 1,
  limit = 20
): Promise<{ data: ChatSession[]; meta: PaginationMeta }> {
  const { data } = await apiClient.get("/chat/sessions", { params: { page, limit } });
  return data;
}

export async function deleteSession(id: string): Promise<void> {
  await apiClient.delete(`/chat/sessions/${id}`);
}

export async function getMessages(
  sessionId: string,
  page = 1,
  limit = 50
): Promise<{ data: Message[]; meta: PaginationMeta }> {
  const { data } = await apiClient.get(`/chat/sessions/${sessionId}/messages`, {
    params: { page, limit },
  });
  return data;
}

export async function sendMessage(sessionId: string, content: string): Promise<Message> {
  const { data } = await apiClient.post(`/chat/sessions/${sessionId}/messages`, { content });
  return data.data ?? data;
}
