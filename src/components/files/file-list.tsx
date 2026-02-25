"use client";

import { Trash2, FileJson, CheckCircle, Loader, AlertCircle, RotateCw } from "lucide-react";
import { useDocuments, useDeleteDocument, useRetryDocument } from "@/hooks/use-documents";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { EmptyState } from "@/components/ui/empty-state";

const statusConfig = {
  pending: { icon: Loader, color: "text-yellow-600", label: "Pending" },
  processing: { icon: Loader, color: "text-blue-600", label: "Processing" },
  completed: { icon: CheckCircle, color: "text-green-600", label: "Completed" },
  failed: { icon: AlertCircle, color: "text-red-600", label: "Failed" },
};

export function FileList() {
  const { data, isLoading } = useDocuments();
  const deleteMutation = useDeleteDocument();
  const retryMutation = useRetryDocument();

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner className="h-6 w-6 text-blue-600" />
      </div>
    );
  }

  const documents = data?.data ?? [];

  if (documents.length === 0) {
    return (
      <EmptyState
        icon={<FileJson className="h-12 w-12" />}
        title="No files yet"
        description="Upload a JSON file to get started with semantic search."
      />
    );
  }

  return (
    <div className="max-h-[calc(100vh-320px)] overflow-auto rounded-xl border border-gray-200">
      <table className="w-full text-left text-sm">
        <thead className="sticky top-0 z-10 border-b border-gray-200 bg-gray-50">
          <tr>
            <th className="px-4 py-3 font-medium text-gray-600">File Name</th>
            <th className="px-4 py-3 font-medium text-gray-600">Status</th>
            <th className="px-4 py-3 font-medium text-gray-600">Chunks</th>
            <th className="px-4 py-3 font-medium text-gray-600">Date</th>
            <th className="px-4 py-3 font-medium text-gray-600"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {documents.map((doc) => {
            const status = statusConfig[doc.status as keyof typeof statusConfig] ?? statusConfig.pending;
            const StatusIcon = status.icon;
            return (
              <tr key={doc.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <FileJson className="h-4 w-4 text-gray-400" />
                    <span className="font-medium text-gray-900">{doc.file_name}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={`flex items-center gap-1.5 ${status.color}`}>
                    <StatusIcon className={`h-4 w-4 ${doc.status === "processing" ? "animate-spin" : ""}`} />
                    {status.label}
                    {doc.status === "processing" && doc.progress > 0 && (
                      <span className="text-xs text-gray-500">{doc.progress}%</span>
                    )}
                  </span>
                  {doc.status === "processing" && (
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
                      <div
                        className="h-full rounded-full bg-blue-500 transition-all duration-500 ease-out"
                        style={{ width: `${doc.progress || 0}%` }}
                      />
                    </div>
                  )}
                  {doc.error_message && (
                    <p className="mt-1 text-xs text-red-500">{doc.error_message}</p>
                  )}
                </td>
                <td className="px-4 py-3 text-gray-600">{doc.chunk_count}</td>
                <td className="px-4 py-3 text-gray-500">
                  {new Date(doc.created_at).toLocaleDateString()}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    {doc.status === "failed" && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => retryMutation.mutate(doc.id)}
                        disabled={retryMutation.isPending}
                        title="Retry processing"
                      >
                        <RotateCw className={`h-4 w-4 text-blue-500 ${retryMutation.isPending ? "animate-spin" : ""}`} />
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteMutation.mutate(doc.id)}
                      disabled={deleteMutation.isPending}
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
