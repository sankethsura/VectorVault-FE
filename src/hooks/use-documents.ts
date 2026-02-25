"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { listDocuments, uploadFile, deleteDocument, retryDocument } from "@/lib/api/documents";

export function useDocuments(page = 1, limit = 20) {
  return useQuery({
    queryKey: ["documents", page, limit],
    queryFn: () => listDocuments(page, limit),
    refetchInterval: 5000,
  });
}

export function useUploadFile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (file: File) => uploadFile(file),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["documents"] });
    },
  });
}

export function useRetryDocument() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => retryDocument(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["documents"] });
    },
  });
}

export function useDeleteDocument() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteDocument(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["documents"] });
    },
  });
}
