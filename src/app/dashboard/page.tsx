"use client";

import { FileJson, MessageSquare, Database } from "lucide-react";
import { useDocuments } from "@/hooks/use-documents";
import { useChatSessions } from "@/hooks/use-chat";
import { Card } from "@/components/ui/card";

export default function DashboardPage() {
  const { data: filesData } = useDocuments();
  const { data: sessionsData } = useChatSessions();

  const totalFiles = filesData?.meta?.total ?? 0;
  const completedFiles = filesData?.data?.filter((d) => d.status === "completed").length ?? 0;
  const totalSessions = sessionsData?.meta?.total ?? 0;

  const stats = [
    {
      label: "Total Files",
      value: totalFiles,
      icon: FileJson,
      color: "text-blue-600 bg-blue-50",
    },
    {
      label: "Indexed Files",
      value: completedFiles,
      icon: Database,
      color: "text-green-600 bg-green-50",
    },
    {
      label: "Chat Sessions",
      value: totalSessions,
      icon: MessageSquare,
      color: "text-purple-600 bg-purple-50",
    },
  ];

  return (
    <div className="p-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">Dashboard</h1>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <div className="flex items-center gap-4">
              <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-10">
        <Card>
          <h2 className="mb-3 text-lg font-semibold text-gray-900">Getting Started</h2>
          <ol className="list-inside list-decimal space-y-2 text-sm text-gray-600">
            <li>Upload a JSON file from the <strong>Files</strong> page</li>
            <li>Wait for processing to complete (embedding + indexing)</li>
            <li>Start a new <strong>Chat</strong> session and ask questions about your data</li>
            <li>VectorVault will search your data semantically and respond with sourced answers</li>
          </ol>
        </Card>
      </div>
    </div>
  );
}
