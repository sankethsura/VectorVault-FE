import apiClient from "@/lib/api-client";

export interface Document {
  id: string;
  file_name: string;
  status: string;
  chunk_count: number;
  s3_url: string;
  error_message: string | null;
  progress: number;
  created_at: string;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export async function uploadFile(file: File): Promise<{ data: Document }> {
  const formData = new FormData();
  formData.append("file", file);
  const { data } = await apiClient.post("/documents/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}

export async function listDocuments(
  page = 1,
  limit = 20,
  status?: string
): Promise<{ data: Document[]; meta: PaginationMeta }> {
  const params: Record<string, string | number> = { page, limit };
  if (status) params.status = status;
  const { data } = await apiClient.get("/documents", { params });
  return data;
}

export async function getDocument(id: string): Promise<{ data: Document }> {
  const { data } = await apiClient.get(`/documents/${id}`);
  return data;
}

export async function retryDocument(id: string): Promise<{ data: Document }> {
  const { data } = await apiClient.post(`/documents/${id}/retry`);
  return data;
}

export async function deleteDocument(id: string): Promise<void> {
  await apiClient.delete(`/documents/${id}`);
}
