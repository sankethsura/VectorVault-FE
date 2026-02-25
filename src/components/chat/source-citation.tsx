"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, FileJson } from "lucide-react";
import type { Source } from "@/lib/api/chat";

export function SourceCitation({ source }: { source: Source }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="rounded-lg border border-gray-200 bg-gray-50 text-xs">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center gap-2 px-3 py-2 text-left"
      >
        {expanded ? (
          <ChevronDown className="h-3 w-3 text-gray-400" />
        ) : (
          <ChevronRight className="h-3 w-3 text-gray-400" />
        )}
        <FileJson className="h-3 w-3 text-gray-400" />
        <span className="font-medium text-gray-700">{source.file_name}</span>
        <span className="ml-auto text-gray-400">
          {(source.score * 100).toFixed(1)}% match
        </span>
      </button>
      {expanded && (
        <div className="border-t border-gray-200 px-3 py-2">
          <p className="text-gray-600 whitespace-pre-wrap">{source.text}</p>
        </div>
      )}
    </div>
  );
}
