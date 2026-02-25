"use client";

import { useAuth } from "@/providers/auth-provider";
import { useDocuments } from "@/hooks/use-documents";
import { useChatSessions } from "@/hooks/use-chat";
import { Card } from "@/components/ui/card";

export default function SettingsPage() {
  const { user } = useAuth();
  const { data: filesData } = useDocuments();
  const { data: sessionsData } = useChatSessions();

  return (
    <div className="p-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">Settings</h1>

      <div className="max-w-2xl space-y-6">
        <Card>
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Account</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Email</span>
              <span className="font-medium text-gray-900">{user?.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">User ID</span>
              <span className="font-mono text-xs text-gray-600">{user?.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Member since</span>
              <span className="text-gray-900">
                {user?.created_at
                  ? new Date(user.created_at).toLocaleDateString()
                  : "N/A"}
              </span>
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Usage</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Files uploaded</span>
              <span className="font-medium text-gray-900">{filesData?.meta?.total ?? 0}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Chat sessions</span>
              <span className="font-medium text-gray-900">{sessionsData?.meta?.total ?? 0}</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
