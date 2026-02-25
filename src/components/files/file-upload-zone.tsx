"use client";

import { useCallback, useState, type DragEvent } from "react";
import { Upload } from "lucide-react";
import { useUploadFile } from "@/hooks/use-documents";
import { Spinner } from "@/components/ui/spinner";

export function FileUploadZone() {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const upload = useUploadFile();

  const handleFile = useCallback(
    (file: File) => {
      setError(null);

      if (!file.name.endsWith(".json")) {
        setError("Only JSON files are accepted");
        return;
      }

      if (file.size > 10 * 1024 * 1024) {
        setError("File must be under 10MB");
        return;
      }

      upload.mutate(file, {
        onError: (err: Error) => setError(err.message),
      });
    },
    [upload]
  );

  const onDrop = useCallback(
    (e: DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={onDrop}
      className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-10 transition-colors ${
        isDragging
          ? "border-blue-400 bg-blue-50"
          : "border-gray-300 hover:border-gray-400"
      }`}
      onClick={() => {
        const input = document.createElement("input");
        input.type = "file";
        input.accept = ".json";
        input.onchange = (e) => {
          const file = (e.target as HTMLInputElement).files?.[0];
          if (file) handleFile(file);
        };
        input.click();
      }}
    >
      {upload.isPending ? (
        <Spinner className="h-8 w-8 text-blue-600" />
      ) : (
        <Upload className="mb-3 h-10 w-10 text-gray-400" />
      )}
      <p className="text-sm font-medium text-gray-700">
        {upload.isPending ? "Uploading..." : "Drop a JSON file here or click to browse"}
      </p>
      <p className="mt-1 text-xs text-gray-500">Max 10MB</p>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      {upload.isSuccess && (
        <p className="mt-2 text-sm text-green-600">File uploaded - processing started</p>
      )}
    </div>
  );
}
