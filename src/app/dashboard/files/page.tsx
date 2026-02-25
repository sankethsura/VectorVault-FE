"use client";

import { FileUploadZone } from "@/components/files/file-upload-zone";
import { FileList } from "@/components/files/file-list";

export default function FilesPage() {
  return (
    <div className="p-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">Files</h1>
      <div className="mb-8">
        <FileUploadZone />
      </div>
      <FileList />
    </div>
  );
}
